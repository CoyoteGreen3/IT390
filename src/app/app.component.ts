import { Component } from '@angular/core';

interface JournalEntry {
  id: number;
  title: string;
  artist: string;
  album: string;
  mood: string;
  rating: number;
  date: string;
  notes: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  appTitle = 'SoundStage Music Journal';

  entries: JournalEntry[] = [
    {
      id: 1,
      title: 'Midnight City',
      artist: 'M83',
      album: 'Hurry Up, We\'re Dreaming',
      mood: 'Energetic',
      rating: 5,
      date: 'May 2, 2026',
      notes: 'Great song for late night studying and building a playlist with a high energy mood.'
    },
    {
      id: 2,
      title: 'Sweet Disposition',
      artist: 'The Temper Trap',
      album: 'Conditions',
      mood: 'Reflective',
      rating: 4,
      date: 'April 28, 2026',
      notes: 'This track fits a personal music journal because it connects a song with a specific mood and memory.'
    },
    {
      id: 3,
      title: 'Electric Feel',
      artist: 'MGMT',
      album: 'Oracular Spectacular',
      mood: 'Fun',
      rating: 4,
      date: 'April 24, 2026',
      notes: 'Useful example for showing how SoundStage could organize songs by vibe, rating, and listening notes.'
    },
    {
      id: 4,
      title: 'After Dark',
      artist: 'Mr.Kitty',
      album: 'Time',
      mood: 'Dark / Chill',
      rating: 5,
      date: 'April 20, 2026',
      notes: 'A strong entry for demonstrating detail information after selecting a song from the master list.'
    }
  ];

  selectedEntry: JournalEntry = this.entries[0];

  selectEntry(entry: JournalEntry): void {
    this.selectedEntry = entry;
  }
}
