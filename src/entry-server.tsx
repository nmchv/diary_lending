import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { site } from './config';
import { App, routes } from './routes';

export const siteUrl = site.url;
export const pages = Object.entries(routes).map(([path, { title, description }]) => ({ path, title, description }));
export const render = (path: string) => renderToString(<StrictMode><App path={path} /></StrictMode>);
