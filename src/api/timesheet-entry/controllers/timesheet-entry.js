'use strict';
const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::timesheet-entry.timesheet-entry', ({ strapi }) => ({
  async create(ctx) {
    const user = ctx.state.user;
    if (!user) return ctx.badRequest('No authenticated user found');

    // FIX: Extract rate and supervisor_signature from the request
    const { date, hours, description, rate, supervisor_signature } = ctx.request.body.data;

    const entry = await strapi.entityService.create('api::timesheet-entry.timesheet-entry', {
      data: {
        date,
        hours,
        description,
        rate,
        supervisor_signature, // Pass the image data
        entry_status: 'pending',
        users_permissions_user: user.id, 
        publishedAt: new Date()
      }
    });

    const sanitizedEntity = await this.sanitizeOutput(entry, ctx);
    return this.transformResponse(sanitizedEntity);
  }
}));