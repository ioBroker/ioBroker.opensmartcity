import React from 'react';
import PropTypes from 'prop-types';

import Map from './components/Map';

/** The state of a thing that tells whether the FROST server reports it as online (role `indicator.reachable`) */
const STATUS = 'status';

class OpenSmartCityMap extends window.visRxWidget {
    constructor(props) {
        super(props);
        this.state._key = 0;
        this.hideHome = null;
    }

    static getWidgetInfo() {
        return {
            id: 'tplOpenSmartCityMap',

            visSet: 'opensmartcity',
            visSetLabel: 'set_label', // Label of widget set
            visSetColor: '#dcca19', // color of a widget set

            visWidgetLabel: 'OpenSmartCityMap',  // Label of widget
            visName: 'OpenSmartCityMap',
            visAttrs: [{
                name: 'common',
                fields: [
                    {
                        name: 'noCard',
                        label: 'without_card',
                        type: 'checkbox',
                        default: false,
                    },
                    {
                        name: 'widgetTitle',
                        label: 'name',
                        hidden: '!!data.noCard',
                    },
                    {
                        label: 'instance',
                        name: 'instance',
                        type: 'instance',
                        adapter: 'opensmartcity',
                    },
                    {
                        name: 'hideHome',
                        label: 'hide_home',
                        type: 'checkbox',
                    },
                    {
                        label: 'zoom_level',
                        name: 'zoomLevel',
                        type: 'slider',
                        min: -1,
                        max: 17,
                        default: 0,
                    },
                ],
            }],
            visDefaultStyle: {
                width: '100%',
                height: 300,
                position: 'relative',
            },
            visPrev: 'widgets/opensmartcity/img/prev_opensmartcity.png',
        };
    }

    // eslint-disable-next-line class-methods-use-this
    getWidgetInfo() {
        return OpenSmartCityMap.getWidgetInfo();
    }

    /**
     * The stations to show: the channels with a location, with their data streams and whether they are online
     *
     * @param {Record<string, ioBroker.ChannelObject>} things the channels of the instance
     * @param {Record<string, ioBroker.StateObject>} dataStreams the states of the instance
     * @param {Record<string, ioBroker.State>} values the values of the states
     * @param {string} lang the language of the names
     */
    static buildPoints(things, dataStreams, values, lang) {
        return Object.keys(things).map(id => {
            const obj = things[id];
            if (!obj.native || !obj.native.coordinates || !obj.native.coordinates.length) {
                return null;
            }
            // `<thing>.status` is no measured value, but whether the FROST server reports the station as online
            const statusId = `${id}.${STATUS}`;
            const status = values[statusId]?.val;
            return {
                longitude: obj.native.coordinates[0],
                latitude: obj.native.coordinates[1],
                name: obj.common.name && typeof obj.common.name === 'object' ? (obj.common.name[lang] || obj.common.name.en) : (obj.common.name || ''),
                description: obj.common.desc && typeof obj.common.desc === 'object' ? (obj.common.desc[lang] || obj.common.desc.en) : (obj.common.desc || ''),
                online: status === undefined || status === null ? null : !!status,
                dataStreams: Object.keys(dataStreams).filter(dsId => dsId.startsWith(`${id}.`) && dsId !== statusId).map(dsId => ({
                    id: dsId.split('.').pop(),
                    name: dataStreams[dsId].common.name,
                    description: dataStreams[dsId].common.desc,
                    value: values[dsId] && values[dsId].val !== undefined ? values[dsId].val : null,
                    unit: dataStreams[dsId].common.unit || '',
                })),
            };
        }).filter(p => p);
    }

    onDataUpdated = (id, state) => {
        const values = { ...this.state.values };
        values[id] = state;
        this.setState({
            values,
            points: OpenSmartCityMap.buildPoints(this.state.things, this.state.dataStreams, values, this.props.context.lang),
        });
    };

    async propertiesUpdate() {
        const subscribed = `${this.state.rxData.instance}.*`;
        // unsubscribe from old
        if (this.subscribed && this.subscribed !== subscribed) {
            this.props.context.socket.unsubscribeObject(this.subscribed, this.onPointsChanged);
            await this.props.context.socket.unsubscribeStates(this.subscribed, this.onDataUpdated);
            this.subscribed = null;
        }
        if (this.state.rxData.instance !== null && this.state.rxData.instance !== undefined && this.subscribed !== subscribed) {
            this.subscribed = subscribed;
            const things = await this.props.context.socket.getObjectViewSystem('channel', this.subscribed.replace(/\*$/, ''), `${this.subscribed.replace(/\*$/, '')}\u9999`);
            const dataStreams = await this.props.context.socket.getObjectViewSystem('state', this.subscribed.replace(/\*$/, ''), `${this.subscribed.replace(/\*$/, '')}\u9999`);
            const values = await this.props.context.socket.getForeignStates(this.subscribed);

            this.setState({
                things,
                values,
                dataStreams,
                points: OpenSmartCityMap.buildPoints(things, dataStreams, values, this.props.context.lang),
            }, async () => {
                await this.props.context.socket.subscribeObject(this.subscribed, this.onPointsChanged);
                await this.props.context.socket.subscribeState(this.subscribed, this.onDataUpdated);
            });
        }
    }

    static getI18nPrefix() {
        return 'opensmartcity_';
    }

    async componentDidMount() {
        super.componentDidMount();
        await this.propertiesUpdate();
    }

    onPointsChanged = (id, obj) => {
        if (!obj) {
            if (this.state.things[id]) {
                const things = { ...this.state.things };
                delete things[id];
                this.setState({
                    things,
                    points: OpenSmartCityMap.buildPoints(things, this.state.dataStreams, this.state.values, this.props.context.lang),
                });
            } else if (this.state.dataStreams[id]) {
                const dataStreams = { ...this.state.dataStreams };
                delete dataStreams[id];
                this.setState({
                    dataStreams,
                    points: OpenSmartCityMap.buildPoints(this.state.things, dataStreams, this.state.values, this.props.context.lang),
                });
            }
        } else if (obj.type === 'channel') {
            const things = { ...this.state.things };
            things[id] = obj;
            this.setState({
                things,
                points: OpenSmartCityMap.buildPoints(things, this.state.dataStreams, this.state.values, this.props.context.lang),
            });
        } else if (obj.type === 'state') {
            const dataStreams = { ...this.state.dataStreams };
            dataStreams[id] = obj;
            this.setState({
                dataStreams,
                points: OpenSmartCityMap.buildPoints(this.state.things, dataStreams, this.state.values, this.props.context.lang),
            });
        }
    };

    async componentWillUnmount() {
        if (this.subscribed) {
            await this.props.context.socket.unsubscribeObject(this.subscribed, this.onPointsChanged);
            await this.props.context.socket.unsubscribeState(this.subscribed, this.onDataUpdated);
            this.subscribed = null;
        }
    }

    onRxDataChanged() {
        this.propertiesUpdate();
    }

    renderWidgetBody(props) {
        super.renderWidgetBody(props);

        if (this.hideHome === null) {
            this.hideHome = this.state.rxData.hideHome;
        } else if (this.hideHome !== this.state.rxData.hideHome) {
            this.hideHome = this.state.rxData.hideHome;
            setTimeout(() => this.setState({ _key: this.state._key + 1 }), 100);
        }

        const content = <Map
            key={this.state._key}
            socket={this.props.context.socket}
            id={`map_${this.props.id}`}
            things={this.state.points || []}
            hideHome={this.state.rxData.hideHome}
            zoomLevel={this.state.rxData.zoomLevel}
        />;

        if (!this.state.rxData.noCard) {
            return this.wrapContent(content);
        }

        return content;
    }
}

OpenSmartCityMap.propTypes = {
    context: PropTypes.object,
    themeType: PropTypes.string,
    style: PropTypes.object,
    data: PropTypes.object,
};

export default OpenSmartCityMap;
