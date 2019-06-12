**This FAQ is currently a work in progress, and is subject to change pretty often.**

Below is a list of "common questions" asked in both Github issues or on the Strapi slack. Please note that this list may not be completely up to date.
___

**Table of Contents**
- [Environment Support](#environment-support)
  * [Windows](#windows)
- [Deployment Options](#deployment-options)
  * [SSL Support](#ssl-support)
- [Best Practices](#best-practices)
  * [Front-end](#front-end)
  * [Model & Field naming schemes](#model---field-naming-schemes)
  * [Upgrading between versions](#upgrading-between-versions)
- [Common Error Messages](#common-error-messages)
  * [WARN EACCES or Error: EACCES: permission denied](#warn-eacces-or-error--eacces--permission-denied)
  * [URL not defined](#url-not-defined)
  * [Add user page is blank](#add-user-page-is-blank)
___

# Environment Support

## Windows

Currently Windows has known issues, right now it is recommended that you either use WSL (Windows Subsystem Linux) or setup a Linux virtual machine. Better support will come eventually but right now it is not a priority for core Strapi development. [Related Issue](https://github.com/strapi/strapi/issues/1281)

# Deployment Options

Strapi as a headless CMS does not work well on cloud-based "serverless" environments like heroku. 
If you need a persistent file system for your media, it is best is to get a virtual private server from Digital Ocean, Vultr, or similar.

## SSL Support

Typically it is much easier when working with Nodejs projects to offload SSL and encryption to external services such as Nginx or Apache. Below is a basic guide on getting started with Nginx, Let's Encrypt, Vultr, and MySQL to get Strapi up and running in a production level environment:

[DMehaffy's Guide to Strapi in Production](https://medium.com/@derrickmehaffy/using-strapi-in-production-with-https-717af82d1445)

# Best Practices

## Front-end

Strapi is consumer/front-end agnostic and thus provides no means of submitting a form directly via `application/x-www-form-urlencoded` or `multipart/form-data` (which is the content-type when submitting forms). You will need to send your requests via Ajax as `application/json`.

## Model & Field naming schemes

Right now the Strapi backend does not handle different case options or symbols very well, this is being worked on however in the short term you will need to use all lowercase naming schemes. Many of us know this is ugly and makes the frontend look "incomplete" or "unprofessional", however until the backend support it, this is a requirement.

The follow list has some examples of unsupported case styles (not limited to):

* camelCase
* PascalCase
* snake_case
* Sentence case
* ect..ect

Using an unsupported case style can cause problems with relations, breaking the GraphQL plugin, and many other unknown problems. As stated before in the future the Strapi team would like to add support for this but there is a lot of the internal API that needs to be rebuilt to split the backend schema from the frontend display names.

## Upgrading between versions

There are two ways to update from release to release, you can use the migration guides published here in the wiki to update from minor version to minor version, one by one. Or if you have not made any major changes to your models controllers and services, you can use the simple guide published by DMehaffy [here](https://github.com/strapi/strapi/issues/1880).

# Common Error Messages

## WARN EACCES or Error: EACCES: permission denied

This is due to a permissions problem with your global node directory please see the [following link](https://docs.npmjs.com/resolving-eacces-permissions-errors-when-installing-packages-globally) from NPM

Or use something like NVM/NPX

## URL not defined

Upgrade to Node v10, version 8, 11 or anything above node 10 are not supported. [Related issue](https://github.com/strapi/strapi/issues/2428)

## Add user page is blank

If you are using Nginx to proxy your Strapi application with SSL you may hit an issue with the add user page showing a blank white screen, please see [this](https://github.com/strapi/strapi/issues/2424) issue for more information however you will need to modify your proxy block in your Nginx config to include the following:

```
location /content-manager {
  proxy_set_header X-Forwarded-Host 'strapi';
  proxy_pass http://localhost:1337;
}
```

