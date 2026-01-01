'use strict';

/**
 * timesheet-entry controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::timesheet-entry.timesheet-entry', ({ strapi }) => ({
  async create(ctx) {
    const user = ctx.state.user;

    // Security Check: User must be logged in
    if (!user) {
      return ctx.badRequest('No authenticated user found');
    }

    // Get the data from the frontend
    const { date, hours, description } = ctx.request.body.data;

    // Create the entry using Entity Service (Bypasses the 'Invalid Key' check)
    const entry = await strapi.entityService.create('api::timesheet-entry.timesheet-entry', {
      data: {
        date,
        hours,
        description,
        entry_status: 'pending',
        users_permissions_user: user.id, // We manually assign the user here
        publishedAt: new Date() // Publish immediately
      }
    });

    // Return the sanitized result
    const sanitizedEntity = await this.sanitizeOutput(entry, ctx);
    return this.transformResponse(sanitizedEntity);
  }
}));