**This FAQ is currently a work in progress, and is subject to change pretty often.**

Below is a list of "common questions" asked in both Github issues or on the Strapi slack. Please note that this list may not be completely up to date.

# Environment Support

## Windows

Currently Windows has known issues, right now it is recommended that you either use WSL (Windows Subsystem Linux) or setup a Linux virtual machine. Better support will come eventually but right now it is not a priority for core Strapi development.

## Yarn

Just like windows support, yarn is currently not supported. Support for yarn will come eventually but is not a priority.

# Deployment Options

Strapi as a headless CMS does not work well on cloud-services like heroku. You need a persistent filesystem for your media. Best is to get a virtual private server from Digitalocean or similar.

# Best Practices

## Front-end

Strapi is consumer/front-end agnostic and thus provides no means of submitting a form directly via `application/x-www-form-urlencoded` or `multipart/form-data` (which is the content-type when submitting forms). You will need to send your requests via Ajax as `application/json`.

