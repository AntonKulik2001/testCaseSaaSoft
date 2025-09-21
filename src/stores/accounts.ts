import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Account } from '../types';

const STORAGE_KEY = 'accounts_v1';

export const useAccountsStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>([]);

  function load() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as Account[];
      accounts.value = parsed;
    } catch (e) {
      console.error('Failed to parse accounts from storage', e);
    }
  }

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts.value));
  }

  function addEmpty() {
    const newAccount: Account = {
      id: String(Date.now()) + Math.random().toString(36).slice(2,8),
      labels: [],
      labelsRaw: '',
      type: 'LDAP',
      login: '',
      password: null,
    };
    accounts.value.push(newAccount);
    persist();
    return newAccount;
  }

  function update(accountId: string, partial: Partial<Account>) {
    const idx = accounts.value.findIndex(a => a.id === accountId);
    if (idx === -1) return;
    accounts.value[idx] = { ...accounts.value[idx], ...partial };
    persist();
  }

  function remove(accountId: string) {
    accounts.value = accounts.value.filter(a => a.id !== accountId);
    persist();
  }
  
  load();

  return { accounts, addEmpty, update, remove, load, persist };
});