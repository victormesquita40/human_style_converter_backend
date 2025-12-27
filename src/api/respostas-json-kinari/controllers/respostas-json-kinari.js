'use strict';
const { factories } = require('@strapi/strapi');

// CORREÇÃO: O UID deve usar underscores para corresponder ao nome da API (respostas-json_kinari)
module.exports = factories.createCoreController('api::respostas-json-kinari.respostas-json-kinari', ({ strapi }) => ({
  /**
   * Workaround para um bug no super.update().
   * Esta implementação usa o entityService diretamente para garantir a atualização.
   */
  async update(ctx) {
    try {
      const { id } = ctx.params;
      const { data } = ctx.request.body;

      // CORREÇÃO: O UID aqui também deve usar underscores
      const updatedEntity = await strapi.entityService.update('api::respostas-json-kinari.respostas-json-kinari', id, {
        data: data,
      });

      const sanitizedEntity = await this.sanitizeOutput(updatedEntity, ctx);
      return this.transformResponse(sanitizedEntity);
      
    } catch (error) {
      return ctx.internalServerError('Erro interno ao atualizar a entidade.', { 
        error: error.message
      });
    }
  }
}));