'use strict';

module.exports = (plugin) => {
  plugin.controllers.auth.emailConfirmation = async (ctx) => {
    console.log('=== Custom emailConfirmation invoked at:', new Date().toISOString());
    console.log('Request headers:', ctx.request.headers);
    const { confirmation: token } = ctx.query;
    console.log('Token received:', token);

    const userService = plugin.services.user;
    const user = await strapi.entityService.findMany('plugin::users-permissions.user', {
      filters: { confirmationToken: token },
      populate: ['role'],
    })[0];

    if (!user) {
      console.log('No user found for token:', token);
      return ctx.badRequest('Invalid confirmation token');
    }

    console.log('User found:', user.id, 'Email:', user.email, 'Current role ID:', user.role?.id);

    const roleId = user.role?.id || 1;
    console.log('Role ID to retain:', roleId);

    const updatedUser = await userService.edit(user.id, {
      confirmed: true,
      confirmationToken: null,
      role: roleId,
    });

    console.log('User updated:', updatedUser.id, 'Confirmed:', updatedUser.confirmed, 'New role ID:', updatedUser.role?.id);

    const frontendUrl = strapi.config.get('server.frontendUrl', 'https://dundaloo.unplexi.com/login');
    console.log('Redirecting to:', frontendUrl);
    ctx.redirect(frontendUrl);

    return ctx.send({
      message: 'Email confirmed successfully',
      user: updatedUser,
    });
  };

  const originalForgotPassword = plugin.controllers.auth.forgotPassword;
  plugin.controllers.auth.forgotPassword = async (ctx) => {
    console.log('DEBUG: Starting forgotPassword at:', new Date().toISOString());
    console.log('DEBUG: Request body:', JSON.stringify(ctx.request.body, null, 2));
    try {
      await originalForgotPassword(ctx);
      console.log('DEBUG: forgotPassword completed successfully');
      return ctx.body;
    } catch (error) {
      console.error('DEBUG: forgotPassword error:', error.message, error.stack);
      throw error;
    }
  };

  // Added resetPassword customization
  const originalResetPassword = plugin.controllers.auth.resetPassword;
  plugin.controllers.auth.resetPassword = async (ctx) => {
    console.log('DEBUG: Starting resetPassword at:', new Date().toISOString());
    console.log('DEBUG: Request body:', JSON.stringify(ctx.request.body, null, 2));
    try {
      await originalResetPassword(ctx);
      console.log('DEBUG: resetPassword completed successfully');
      const frontendUrl = strapi.config.get('server.frontendUrl', 'https://dundaloo.unplexi.com/login');
      console.log('DEBUG: Redirecting to:', frontendUrl);
      ctx.redirect(frontendUrl);
      return ctx.send({
        message: 'Password reset successfully',
      });
    } catch (error) {
      console.error('DEBUG: resetPassword error:', error.message, error.stack);
      throw error;
    }
  };

  return plugin;
};