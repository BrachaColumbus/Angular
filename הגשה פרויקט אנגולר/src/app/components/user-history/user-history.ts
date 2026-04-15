import { Component, OnInit } from '@angular/core';
import { UserHistoryService, UserAction } from '../../services/user-history';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-history.html'
})
export class UserHistory implements OnInit {
  actions: UserAction[] = [];

  constructor(private historyService: UserHistoryService) {}

  ngOnInit() {
    this.actions = this.historyService.getHistory();
  }

  // פונקציות המיון
  sortNewest() {
    this.actions.sort((a, b) => b.date.getTime() - a.date.getTime());
  }

  sortOldest() {
    this.actions.sort((a, b) => a.date.getTime() - b.date.getTime());
  }
}