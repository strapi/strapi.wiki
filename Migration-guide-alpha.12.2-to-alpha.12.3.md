**Here are the major changes:**

- Framework test suite
- Filters in the content manager plugin
- One way relation in the content type builder
- GraphQL update: timestamp fields update and some bug fixes
- Fix delete manyToMany relations with mongoose

**Usefull links:**
- Change log: https://github.com/strapi/strapi/releases/tag/v3.0.0-alpha.12.3
- GitHub diff: https://github.com/strapi/strapi/compare/v3.0.0-alpha.12.2...v3.0.0-alpha.12.3

<br>

> Feel free to [join us on Slack](http://slack.strapi.io) and ask questions about the migration process.

<br>

## Getting started

Install Strapi `alpha.12.3` globally on your computer. To do so run `npm install strapi@3.0.0-alpha.12.3 -g`.

When it's done, generate a new empty project `strapi new myNewProject` (don't pay attention to the database configuration).

<br>

## Update node modules

Update the Strapi's dependencies version (move Strapi's dependencies to `3.0.0-alpha.12.3` version) of your project.

Run `npm install strapi@3.0.0-alpha.12.3 --save` to update your strapi version and then run the same command for `strapi-mongoose` or `strapi-bookshelf` depending of the module you use in your application.

<br>

## Update the Admin

> If performed modifications in the Admin, you will have to manually migrate your changes.

Delete your old admin folder and replace it by the new one.

<br>

## Update the Plugins

> If you did custom update on one of the plugin, you will have to manually migrate your update.

Copy the fields and relations you had in your `/plugins/users-permissions/models/User.settings.json` file in the new one.

Then, delete your old `plugins` folder and replace it by the new one.

<br>

## ⚠️ Warning for SQL users

Please check your `decimal` data type. If in the past you received `string` instead of `number` the issue has been fixed.

Similarly for `boolean` type, if in the past you received `1` and `0` instead of `true` and `false`. We fixed it.

<br>

## ⚠️ Warning for GraphQL users

GraphQL timestamp attribute change. If you are using `mongoose` nothing will change for you.

If you are using `bookshelf` you will have to change `created_at` and `updated_at` by `createdAt` and `updatedAt`


That's all, you have now upgraded to Strapi `alpha.12.3`.
