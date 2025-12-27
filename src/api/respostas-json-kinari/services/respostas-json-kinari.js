'use strict';

/**
 * respostas-json-kinari service
 */

const { factories } = require('@strapi/strapi');

// CORREÇÃO: O UID deve usar underscores
module.exports = factories.createCoreService('api::respostas-json-kinari.respostas-json-kinari');