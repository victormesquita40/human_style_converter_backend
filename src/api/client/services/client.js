'use strict';

/**
 * client service
 */

const { factories } = require('@strapi/strapi');

module.exports = factories.createCoreService('api::client.client');
