FROM nginx:latest

ENV ARCH x64
ENV NODE_VERSION 20.9.0

# RUN curl -fsSLO --compressed "https://nodejs.org/dist/v$NODE_VERSION/node-v$NODE_VERSION-linux-$ARCH.tar.gz" \
#     && tar -xzf "node-v$NODE_VERSION-linux-$ARCH.tar.gz" -C /usr/local --strip-components=1 --no-same-owner \
#     && rm "node-v$NODE_VERSION-linux-$ARCH.tar.gz" \
#     && node --version \
#     && npm --version

RUN curl -fsSLO --compressed "https://nodejs.org/dist/v$NODE_VERSION/node-v$NODE_VERSION-linux-$ARCH.tar.gz"
RUN tar -xzf "node-v$NODE_VERSION-linux-$ARCH.tar.gz" -C /usr/local --strip-components=1 --no-same-owner
RUN rm "node-v$NODE_VERSION-linux-$ARCH.tar.gz"
RUN node --version 

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

