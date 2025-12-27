'use strict';

/**
 * respostas-json-kinari router
 */

const { factories } = require('@strapi/strapi');

// CORREÇÃO: O UID deve usar underscores
module.exports = factories.createCoreRouter('api::respostas-json-kinari.respostas-json-kinari');