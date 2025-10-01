import React from 'react';
import PropTypes from 'prop-types';

function NoteItemAction({ id, archived, onDelete, onArchive }) {
    return (
        <div className='note-item__action'>
            <button className='note-item__delete-button' onClick={() => onDelete(id)}>Delete</button>
            <button className='note-item__archive-button' onClick={() => onArchive(id)}>{archived ? 'Unarchive' : 'Archive'}</button>
        </div>
    );
}

NoteItemAction.propTypes = {
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    archived: PropTypes.bool.isRequired,
    onDelete: PropTypes.func.isRequired,
    onArchive: PropTypes.func.isRequired,
}

export default NoteItemAction;
