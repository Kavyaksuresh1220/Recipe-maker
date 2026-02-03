import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Login } from './login/login';
import { Register } from './register/register';
import { Recipe } from './recipe/recipe';
import { SavedRecipe } from './saved-recipe/saved-recipe';
import { ViewRecipe } from './view-recipe/view-recipe';
import { Profile } from './profile/profile';
import { Pnf } from './pnf/pnf';

export const routes: Routes = [
    {
        path:'',component:Home
    },
    {
        path:'about',component:About
    },
    {
        path:'contact',component:Contact
    },
    {
        path:'login',component:Login
    },
    {
        path:'register',component:Register
    },
    {
        path:'All-recipe',component:Recipe
    },
    {
        path:'Saved-recipe',component:SavedRecipe
    },
     {
        path:'view-recipe/:id',component:ViewRecipe
    },
     {
        path:'profile',component:Profile
    },
     {
        path:'**',component:Pnf
    },
];
