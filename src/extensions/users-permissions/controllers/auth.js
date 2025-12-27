'use strict';

const { sanitize } = require('@strapi/utils');
const _ = require('lodash');

module.exports = {
  async emailConfirmation(ctx) {
    console.log('=== Custom emailConfirmation invoked at:', new Date().toISOString());
    console.log('Request headers:', ctx.request.headers);
    const { confirmation: token } = ctx.query;
    console.log('Token received:', token);

    const userService = strapi.plugins['users-permissions'].services.user;
    const user = await strapi
      .query('plugin::users-permissions.user')
      .findOne({ where: { confirmationToken: token }, populate: ['role'] });

    if (!user) {
      console.log('No user found for token:', token);
      return ctx.badRequest('Invalid confirmation token');
    }

    console.log('User found:', user.id, 'Email:', user.email, 'Current role ID:', user.role?.id);

    // Retain the existing role without forcing a default
    const roleId = user.role?.id;
    if (!roleId) {
      console.log('No role found for user, using Authenticated (ID 1) as fallback');
    }
    console.log('Role ID to retain:', roleId || 1);

    const updatedUser = await userService.edit(user.id, {
      confirmed: true,
      confirmationToken: null,
      role: roleId || 1, // Fallback to Authenticated (ID 1) only if no role is set
    });

    console.log('User updated:', updatedUser.id, 'Confirmed:', updatedUser.confirmed, 'New role ID:', updatedUser.role?.id);

    const frontendUrl = strapi.config.get('server.frontendUrl', 'https://your-nextjs-app.onrender.com/login');
    console.log('Redirecting to:', frontendUrl);
    ctx.redirect(frontendUrl);

    return ctx.send({
      message: 'Email confirmed successfully',
      user: await sanitize.contentAPI.output(updatedUser, strapi.getModel('plugin::users-permissions.user')),
    });
  },
};