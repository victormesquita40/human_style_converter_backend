'use strict';

/**
 * global-setting router
 */

const { factories } = require('@strapi/strapi');

module.exports = factories.createCoreRouter('api::global-setting.global-setting');
