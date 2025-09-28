import React from 'react';
import NoteList from './NoteList';
import NoteInput from './NoteInput';
import { getInitialData, showFormattedDate } from '../utils';

class NoteApp extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            notes: getInitialData(),
        };

        this.onDeleteHandler = this.onDeleteHandler.bind(this);
        this.onArchiveHandler = this.onArchiveHandler.bind(this);
        this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
    }

    onDeleteHandler(id) {
        const notes = this.state.notes.filter(note => note.id !== id);
        this.setState({ notes });
    }

    onArchiveHandler(id) {
        const notes = this.state.notes.map(note => {
            if (note.id === id) {
                return { ...note, archived: !note.archived };
            }
            return note;
        });
        this.setState({ notes });
    }

    onAddNoteHandler({ title, body }) {
        this.setState((prevState) => {
            return {
                notes: [
                    ...prevState.notes,
                    { id: +new Date(), title, body, createdAt: new Date().toISOString(), archived: false },
                ],
            }
        });
    }

    render() {
        return (
            <div className='note-app'>
                <h1>Aplikasi Catatan Probadi</h1>
                <NoteInput addNote={this.onAddNoteHandler} />

                <h2>Catatan yang Sudah Dibuat</h2>
                <NoteList
                    notes={this.state.notes.filter(note => !note.archived)}
                    onDelete={this.onDeleteHandler}
                    onArchive={this.onArchiveHandler}
                />

                <h2>Catatan yang Diarsipkan</h2>
                <NoteList
                    notes={this.state.notes.filter(note => note.archived)}
                    onDelete={this.onDeleteHandler}
                    onArchive={this.onArchiveHandler}
                />
            </div>
        );
    }
}

export default NoteApp;
