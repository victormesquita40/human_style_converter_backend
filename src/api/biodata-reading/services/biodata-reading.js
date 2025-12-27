'use strict';

/**
 * biodata-reading service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::biodata-reading.biodata-reading');
