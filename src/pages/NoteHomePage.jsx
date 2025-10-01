import React from 'react';
import NoteList from '../components/NoteList';
import NoteInput from '../components/NoteInput';
import PropTypes from 'prop-types';

function NoteHomePage({ notes = [], onDelete, onArchive, onAddNote }) {
    return (
        <div className='note-home'>
            <h2>Catatan yang Sudah Dibuat</h2>
            <NoteInput onAddNote={onAddNote} />
            {notes.length > 0 ? (
                <NoteList notes={notes} onDelete={onDelete} onArchive={onArchive} />
            ) : (
                <p>Belum ada catatan</p>
            )}
        </div>
    );
}

NoteHomePage.propTypes = {
    notes: PropTypes.arrayOf(PropTypes.object).isRequired,
    onDelete: PropTypes.func.isRequired,
    onArchive: PropTypes.func.isRequired,
    onAddNote: PropTypes.func.isRequired
}

export default NoteHomePage;
