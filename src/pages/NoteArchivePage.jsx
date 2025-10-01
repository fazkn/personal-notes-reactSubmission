import React from 'react';
import PropTypes from 'prop-types';
import NoteList from '../components/NoteList';

function NoteArchivePage({ notes, onDelete, onArchive }) {
    return (
        <div className='note-archive'>
            <h2>Catatan yang Diarsipkan</h2>
            {notes.length > 0 ? (
                <NoteList notes={notes} onDelete={onDelete} onArchive={onArchive} />
            ) : (
                <p>Belum ada catatan yang diarsipkan</p>
            )}
        </div>
    );
}

NoteArchivePage.propTypes = {
    notes: PropTypes.arrayOf(PropTypes.object).isRequired,
    onDelete: PropTypes.func.isRequired,
    onArchive: PropTypes.func.isRequired,
}

export default NoteArchivePage;
