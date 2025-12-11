import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [FormsModule],
  template: `
    <header class="app-header">
      <nav class="nav-bar">
        <div class="nav-left">
          <div class="user-profile">
            <svg class="user-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
        </div>

        <ul class="nav-links">
          <li>
            <a href="#" class="nav-link active">Home</a>
          </li>
          <li>
            <a href="#" class="nav-link">Play List</a>
          </li>
          <li>
            <a href="#" class="nav-link">Artists</a>
          </li>
        </ul>

        <div class="nav-right">
          <button class="menu-toggle" aria-label="Menu">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
            </svg>
          </button>
        </div>
      </nav>

      <div class="search-container">
        <form class="search-form" (submit)="handleSearch($event)">
          <input
            type="search"
            class="search-input"
            placeholder="Search for songs, artists, or albums..."
            [(ngModel)]="searchQuery"
            (input)="handleSearchInput()"
            name="search"
            aria-label="Search music"
          />
          <button type="submit" class="search-button" aria-label="Search">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
          </button>
        </form>
      </div>
    </header>
  `,
  styles: [`
    .app-header {
      background-color: #1a1a1a;
      border-bottom: 2px solid #cc0000;
      padding: 1rem 2rem;
    }

    .nav-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .nav-left {
      display: flex;
      align-items: center;
    }

    .user-profile {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: #cc0000;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color 0.3s ease;
    }

    .user-profile:hover {
      background-color: #ff0000;
    }

    .user-icon {
      width: 24px;
      height: 24px;
      color: white;
    }

    .nav-links {
      display: flex;
      gap: 2rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .nav-link {
      color: #ffffff;
      text-decoration: none;
      font-size: 1rem;
      font-weight: 500;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      transition: all 0.3s ease;
      position: relative;
    }

    .nav-link:hover {
      color: #cc0000;
    }

    .nav-link.active {
      color: #cc0000;
    }

    .nav-link.active::after {
      content: '';
      position: absolute;
      bottom: -0.5rem;
      left: 50%;
      transform: translateX(-50%);
      width: 60%;
      height: 2px;
      background-color: #cc0000;
    }

    .nav-right {
      display: flex;
      align-items: center;
    }

    .menu-toggle {
      background: none;
      border: none;
      color: white;
      cursor: pointer;
      padding: 0.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: color 0.3s ease;
    }

    .menu-toggle:hover {
      color: #cc0000;
    }

    .menu-toggle svg {
      width: 28px;
      height: 28px;
    }

    .search-container {
      max-width: 600px;
      margin: 0 auto;
    }

    .search-form {
      position: relative;
      display: flex;
      align-items: center;
    }

    .search-input {
      width: 100%;
      padding: 0.875rem 3rem 0.875rem 1.25rem;
      background-color: #2a2a2a;
      border: 2px solid #3a3a3a;
      border-radius: 25px;
      color: white;
      font-size: 0.95rem;
      outline: none;
      transition: all 0.3s ease;
    }

    .search-input::placeholder {
      color: #888;
    }

    .search-input:focus {
      border-color: #cc0000;
      background-color: #333;
    }

    .search-button {
      position: absolute;
      right: 0.5rem;
      background-color: #cc0000;
      border: none;
      border-radius: 50%;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color 0.3s ease;
    }

    .search-button:hover {
      background-color: #ff0000;
    }

    .search-button svg {
      width: 20px;
      height: 20px;
      color: white;
    }

    @media (max-width: 768px) {
      .app-header {
        padding: 1rem;
      }

      .nav-links {
        gap: 1rem;
      }

      .nav-link {
        font-size: 0.875rem;
        padding: 0.375rem 0.75rem;
      }

      .search-input {
        padding: 0.75rem 3rem 0.75rem 1rem;
        font-size: 0.875rem;
      }
    }
  `]
})
export class HeaderComponent {
  searchQuery = '';
  onSearch = output<string>();

  handleSearch(event: Event): void {
    event.preventDefault();
    if (this.searchQuery.trim()) {
      this.onSearch.emit(this.searchQuery.trim());
    }
  }

  handleSearchInput(): void {
    if (this.searchQuery.trim() === '') {
      this.onSearch.emit('');
    }
  }
}
