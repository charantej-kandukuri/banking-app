Sonar Tutorial:

1. https://stackblitz.com/c/edit/node-3a74tqe9?file=index.js
2. https://chatgpt.com/c/697ca95c-6abc-8322-ae2b-0073a5059be2
3. token: nestjs-app: sqp_247b4ac208936802bb5f3747ece47bf08d47bb76

Setup Steps:

1. UI - create new project
2. generate token
3. local project
4. run command
   sonar \
    -Dsonar.host.url=http://localhost:9000 \
    -Dsonar.token=sqp_247b4ac208936802bb5f3747ece47bf08d47bb76 \
    -Dsonar.projectKey=nestjs-app
5. check report on UI.
