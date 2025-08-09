# VideoBrowse

![+.png](public/+.png)

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/enzoaits-projects/v0-video-browsing-app)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.dev-black?style=for-the-badge)](https://v0.dev/chat/projects/NafD8g92xqx)

## Context

This simple project has been almost completely built by the latest OpenAI's model, [GPT 5](https://openai.com/gpt-5/) using [v0](https://v0.dev).

I made this project to see how far AI has come in terms of capacities to build a complete and fully functional app, only with prompts provided by the users. I must say that the generated output is beyond anything AI has been able to produce so far. I only made a few changes to fix minor bugs that the AI couldn't fix itself only with prompts, and also added a few features myself.

Almost the entirety of the project has been built by the AI with only the changes and additions provided by the latest commit being mines.

For more info about the prompts I used you can [check the full conversation on v0](https://v0.dev/chat/projects/NafD8g92xqx).

## Overview 

This is a simple VideoBrowser application allowing the user to add, manage and watch videos using the [YouTube's API](https://developers.google.com/youtube/v3?hl=fr).

## Features

- Add videos : Head over the `Add` page to manually enter the URL of the video you want to add to your library

- Create playlists : Click on the `Playlist` page button in the Header to quickly create and manage your playlists, alternatively, you can create a playlist directly on a video's page

- Add videos to playlists : Click on the video you want to watch and press the `Save to playlist` button to quickly add the video to playlists

## Installation

1. Install the dependencies

```sh
git clone
npm i --force
```
2. Rename `.env.example` to `.env` and add your [YouTubeAPI's key](https://developers.google.com/youtube/registering_an_application?hl=fr).

```js
YOUTUBE_API_KEY="YOUR_API_KEY_HERE" //Add your API key here.
```

3. Start the project

```sh
npm run dev
```
