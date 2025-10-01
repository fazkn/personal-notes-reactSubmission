import React from 'react';
import { Link } from 'react-router-dom';

function NoteNavigation() {
    return (
        <nav>
            <ul>
                <li><Link to='/'>Home</Link></li>
                <li><Link to='/search'>Search</Link></li>
                <li><Link to='/archive'>Archive</Link></li>
            </ul>
        </nav>
    );
}

export default NoteNavigation;