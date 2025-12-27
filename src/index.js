'use strict';

module.exports = {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/*{ strapi }*/) {
    // Add this line
    console.log(`>>>> DEBUG: DATABASE_URL from env is: ${process.env.DATABASE_URL}`);
  },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  bootstrap({ strapi }) {
    // Update the role type for "kirinari" (ID 6) to 'authenticated'
    strapi.db.query('plugin::users-permissions.role').update({
      where: { id: 6 }, // ID of the "kirinari" role
      data: { type: 'authenticated' }, // Set to 'authenticated'
    }).then(() => {
      console.log('Role "kirinari" type updated to authenticated');
    }).catch(err => {
      console.error('Error updating role type:', err);
    });
  },
};