## Steps to modify the front-end

### 1. Setup
*Here I'm going to detail my setup*

- Node.js version : v.10.10.0
- Npm version : 6.4..1
- Database: Mongod, Postgresql
- O.S: MacOs Mojave v.10.14.1 Beta

*Install the dev environment :*

```
# In a terminal window clone the strapi repository
$ mkdir repositories && cd repositories
$ git clone git@github.com:strapi/strapi.git && cd strapi
$ npm run setup
```

### 2. Once the setup is completed create a dev app

```
# In a new terminal window
$ mkdir sandbox && cd sandbox
# Create a dev app
$ strapi new my-app --dev

# Start your db
$ mongod

# Start the strapi server
$ cd sandbox/my-app && strapi start

# Start the front-end server to make modify the front-end
# In a new terminal window
$ cd sandbox/my-app/admin && npm start
```

### 3. Switch from your dev app to a prod one

*To switch from your dev app to your prod app you will have to build the admin and the plugins in the strapi repository and create a prod app.*

```
# In a terminal window navigate to the strapi repository
$ cd repositories/strapi

# Build the plugins with your modification
$ npm run setup:build
```

If the setup completed successfully you can create a new app with your modifications

```
# In a new terminal window
$ cd sandbox
$ strapi new my-prod-app
$ cd my-prod-app && strapi start
```

You should see your modifications in your prod app and be able to deploy it.

## Steps to create a plugin and install it in all your strapi projects

To create a plugin and install it in all your projects follow the first two steps from above.

### 1. Create a plugin

```
# In a terminal window
$ cd sandbox && strapi new my-app --dev
$ cd my-app && strapi generate:plugin my-plugin
```
Once the plugin is created copy the `my-plugin` folder into the `repositories` folder (where strapi is cloned).

### 2. Link the `strapi-helper-plugin`

```
$ cd repositories/my-plugin && npm link strapi-helper-plugin
```

### 3. Install the plugin in your dev app to modify it

```
# Navigate to the dev app (generated with the --dev flag)
$ cd sandbox/my-app/plugins
$ ln -s ../../../repositories/my-plugin ./
```

### 4. Build the plugin admin

To build the plugin's admin you will have to run the following commands inside your dev app where the plugins is installed:

```
$ cd sandbox/my-app
$ npm run setup --plugins
```

### 5. Install your plugin in a prod app

To install into your production application you just need to copy the folder of your plugin into your prod application `plugins` one.
