'use strict';

/**
 * global-setting service
 */

const { factories } = require('@strapi/strapi');

module.exports = factories.createCoreService('api::global-setting.global-setting');
