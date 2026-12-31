# Dawg: A Dynamic Gaming Hub

Dawg is a reverse engineering project of the [RAWG API](https://rawg.io/apidocs), the video game database behind [RAWG](https://rawg.io). Built with Next.js and [Neon](https://neon.tech) (serverless Postgres), Dawg offers a seamless experience for gamers of all levels.

## Features

- Explore a vast collection of games across genres, from action to adventure and beyond.
- Manage your wishlist and keep track of your favorite games.
- Dive into detailed game pages to learn about game descriptions, ratings, screenshots, reviews, and system requirements.
- Enjoy secure user authentication for personalized experiences and data privacy.

![image](https://github.com/qarq90/project_dawg/assets/124421417/827c3843-27b0-4119-8952-64f24e015db7)

## Getting Started

To get started with Dawg, follow these steps:

1. Clone this repository.
2. Install dependencies by running `npm install`.
3. Create a project in the [Neon console](https://console.neon.tech) and copy its connection string.
4. Copy `.env.example` to `.env` and fill in `DATABASE_URL` and `NEXT_PUBLIC_RAWG_API_KEY`.
5. Create the database tables with `npm run db:setup` (safe to run again).
6. Run the development server using `npm run dev`.
7. Start exploring Dawg and enhancing your gaming experience!

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for any improvements or features you'd like to see in Dawg.
