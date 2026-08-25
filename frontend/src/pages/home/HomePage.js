import React from 'react';
import Hero from './Hero.js';
import MyNotes from './MyNotes.js';
import NotesImages from './NotesImages.js';
import Platform from './Platform.js';
import Brands from './Brands.js';
import News from './News.js';
import OpenAccount from '../OpenAccount.js';
import "./Hero.css"


function HomePage() {
    return ( 
        <div id='heroo'>
            <Hero/>
            <MyNotes/>
            <NotesImages/>
            <Platform/>
            <Brands/>
            <News/>
            <OpenAccount/>
        </div>
     );
}

export default HomePage;