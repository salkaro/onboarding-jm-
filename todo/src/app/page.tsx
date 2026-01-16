'use client';

import { useState, useEffect } from 'react';

// Type définissant la structure d'une note
interface Note {
  id: string;
  title: string;
  description: string;
  date: string;
}

export default function Home() {
  // État pour stocker toutes les notes
  const [notes, setNotes] = useState<Note[]>([]);

  // États pour le formulaire de création
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // États pour les filtres
  const [filterTitle, setFilterTitle] = useState('');
  const [filterDescription, setFilterDescription] = useState('');
  const [filterDate, setFilterDate] = useState('');

  // Charger les notes depuis localStorage au démarrage
  useEffect(() => {
    const storedNotes = localStorage.getItem('notes');
    if (storedNotes) {
      setNotes(JSON.parse(storedNotes));
    }
  }, []);

  // Sauvegarder les notes dans localStorage à chaque modification
  useEffect(() => {
    if (notes.length > 0) {
      localStorage.setItem('notes', JSON.stringify(notes));
    } else {
      localStorage.removeItem('notes');
    }
  }, [notes]);

  // Fonction pour ajouter une nouvelle note
  const addNote = (e: React.FormEvent) => {
    e.preventDefault();

    // Vérifier la limite de 5 notes
    if (notes.length >= 5) {
      alert('Maximum de 5 notes atteint ! Supprimez une note avant d\'en ajouter une nouvelle.');
      return;
    }

    // Vérifier que les champs ne sont pas vides
    if (!title.trim() || !description.trim()) {
      alert('Le titre et la description sont obligatoires.');
      return;
    }

    // Créer la nouvelle note
    const newNote: Note = {
      id: Date.now().toString(), // ID unique basé sur le timestamp
      title: title.trim(),
      description: description.trim(),
      date: new Date().toLocaleDateString('fr-FR'), // Date au format français
    };

    // Ajouter la note à la liste
    setNotes([...notes, newNote]);

    // Réinitialiser le formulaire
    setTitle('');
    setDescription('');
  };

  // Fonction pour supprimer une note
  const deleteNote = (id: string) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  // Fonction pour filtrer les notes
  const filteredNotes = notes.filter(note => {
    const matchTitle = note.title.toLowerCase().includes(filterTitle.toLowerCase());
    const matchDescription = note.description.toLowerCase().includes(filterDescription.toLowerCase());
    const matchDate = note.date.includes(filterDate);

    return matchTitle && matchDescription && matchDate;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <main className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-indigo-900 dark:text-indigo-300">
          📝 Application de Notes
        </h1>

        {/* Formulaire d'ajout de note */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
            Créer une nouvelle note ({notes.length}/5)
          </h2>
          <form onSubmit={addNote} className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Titre
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Entrez le titre de la note"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Entrez la description de la note"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>
            <button
              type="submit"
              disabled={notes.length >= 5}
              className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {notes.length >= 5 ? 'Limite atteinte' : 'Ajouter la note'}
            </button>
          </form>
        </div>

        {/* Filtres */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
            🔍 Filtrer les notes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="filterTitle" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Par titre
              </label>
              <input
                id="filterTitle"
                type="text"
                value={filterTitle}
                onChange={(e) => setFilterTitle(e.target.value)}
                placeholder="Rechercher par titre"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="filterDescription" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Par description
              </label>
              <input
                id="filterDescription"
                type="text"
                value={filterDescription}
                onChange={(e) => setFilterDescription(e.target.value)}
                placeholder="Rechercher par description"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="filterDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Par date
              </label>
              <input
                id="filterDate"
                type="text"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                placeholder="JJ/MM/AAAA"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Liste des notes */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
            Mes notes ({filteredNotes.length})
          </h2>

          {filteredNotes.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
              <p className="text-gray-500 dark:text-gray-400">
                {notes.length === 0
                  ? 'Aucune note pour le moment. Créez-en une !'
                  : 'Aucune note ne correspond aux filtres.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredNotes.map((note) => (
                <div
                  key={note.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                      {note.title}
                    </h3>
                    <button
                      onClick={() => deleteNote(note.id)}
                      className="text-red-500 hover:text-red-700 focus:outline-none"
                      title="Supprimer la note"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {note.description}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    📅 {note.date}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
