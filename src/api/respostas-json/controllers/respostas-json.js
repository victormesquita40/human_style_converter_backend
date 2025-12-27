'use strict';
const { factories } = require('@strapi/strapi');

module.exports = factories.createCoreController('api::respostas-json.respostas-json', ({ strapi }) => ({
  /**
   * Workaround para um bug no super.update().
   * Esta implementação usa o entityService diretamente para garantir a atualização.
   */
  async update(ctx) {
    try {
      const { id } = ctx.params;
      const { data } = ctx.request.body;

      // Usa o Entity Service para atualizar a entidade
      const updatedEntity = await strapi.entityService.update('api::respostas-json.respostas-json', id, {
        data: data,
      });

      // Sanitiza e transforma a resposta para o formato padrão da API
      const sanitizedEntity = await this.sanitizeOutput(updatedEntity, ctx);
      return this.transformResponse(sanitizedEntity);
      
    } catch (error) {
      // Retorna um erro detalhado se algo der errado
      return ctx.internalServerError('Erro interno ao atualizar a entidade.', { 
        error: error.message
      });
    }
  }
}));