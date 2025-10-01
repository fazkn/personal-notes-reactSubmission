import React, { useState } from 'react';
import PropTypes from 'prop-types';
import NoteSearchBar from '../components/NoteSearchBar';
import NoteList from '../components/NoteList';

function NoteSearchPage({ notes, onDelete, onArchive }) {
    const [keyword, setKeyword] = useState('');

    const filteredNotes = notes.filter((note) =>
        note.title.toLowerCase().includes(keyword.toLowerCase())
    );

    return (
        <section>
            <h2>Cari Catatan</h2>
            <NoteSearchBar keyword={keyword} onKeywordChange={setKeyword} />
            <NoteList notes={filteredNotes} onDelete={onDelete} onArchive={onArchive} />
        </section>
    );
}

NoteSearchPage.propTypes = {
    notes: PropTypes.arrayOf(PropTypes.object).isRequired,
    onDelete: PropTypes.func.isRequired,
    onArchive: PropTypes.func.isRequired,
};

export default NoteSearchPage;
