import { createApp } from '@backstage/frontend-defaults';
import catalogPlugin from '@backstage/plugin-catalog/alpha';
import adrPlugin from '@backstage-community/plugin-adr/alpha';
import { navModule } from './modules/nav';
import { homeModule } from './modules/home';
import { signInPageModule } from './modules/signInPage';
import { adrIndexPlugin } from './modules/adrIndex';

export default createApp({
  features: [
    catalogPlugin,
    adrPlugin,
    navModule,
    homeModule,
    signInPageModule,
    adrIndexPlugin,
  ],
});
