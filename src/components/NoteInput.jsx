import React from 'react';
import PropTypes from 'prop-types';

class NoteInput extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            title: '',
            body: '',
        };

        this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
        this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
        this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
    }

    onTitleChangeEventHandler(event) {
        this.setState(() => {
            return { title: event.target.value.slice(0, 50) };
        });
    }

    onBodyChangeEventHandler(event) {
        this.setState(() => {
            return { body: event.target.value };
        });
    }

    onSubmitEventHandler(event) {
        event.preventDefault();
        if (!this.state.title.trim()) {
            alert("Judul nggak boleh kosong!");
            return;
        }
        this.props.onAddNote({
            title: this.state.title,
            body: this.state.body
        });
        this.setState({title: '', body: ''});
        alert("Catatan berhasil ditambahkan!");
    }

    render() {
        return (
            <form className='note-input' onSubmit={this.onSubmitEventHandler}>
                <input type='text' className='note-input__title' placeholder='Masukkan judulnya' value={this.state.title} onChange={this.onTitleChangeEventHandler} required />
                <p className='note-input__title__char-limit'>Sisa karakter: {50 - this.state.title.length}</p>
                <textarea className='note-input__body' placeholder='Tuliskan catatanmu di sini ya...' value={this.state.body} onChange={this.onBodyChangeEventHandler} required />
                <button type='submit' className='note-input__submit-button'>Buat Catatan</button>
            </form>
        );
    }
}

NoteInput.propTypes = {
    onAddNote: PropTypes.func.isRequired
}

export default NoteInput;