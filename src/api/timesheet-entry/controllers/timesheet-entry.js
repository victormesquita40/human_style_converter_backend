'use strict';

/**
 * timesheet-entry controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::timesheet-entry.timesheet-entry', ({ strapi }) => ({
  async create(ctx) {
    // 1. Get the logged-in user's ID
    const user = ctx.state.user;

    // 2. If no user is logged in, return an error (Security check)
    if (!user) {
      return ctx.badRequest(null, [{ messages: [{ id: 'No authenticated user found' }] }]);
    }

    // 3. Automatically add the user ID to the request body
    // This bypasses the "Invalid Key" error because we do it internally
    ctx.request.body.data.users_permissions_user = user.id;
    ctx.request.body.data.entry_status = 'pending'; // Force status to pending

    // 4. Execute the standard create logic
    const response = await super.create(ctx);

    return response;
  },
}));