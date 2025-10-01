import React from 'react';
import PropTypes from 'prop-types';
import NoteItem from './NoteItem';

function NoteList({ notes, onDelete, onArchive }) {
    if (notes.length === 0) {
        return (
            <p className='notes-list__empty-message'>Belum ada catatan yang dibuatt.</p>
        );
    }
    return (
        <div className='notes-list'>
            { notes.map((note) => (
                <NoteItem key={note.id} id={note.id} 
                onDelete={onDelete} onArchive={onArchive} 
                {...note} />
            )) }
        </div>
    );
}

NoteList.propTypes = {
    notes: PropTypes.arrayOf(PropTypes.object).isRequired,
    onDelete: PropTypes.func.isRequired,
    onArchive: PropTypes.func.isRequired,
}

export default NoteList;