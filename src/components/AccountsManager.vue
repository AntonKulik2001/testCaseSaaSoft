<template>
  <div class="manager card">
    <div class="toolbar">
      <h2>Учетные записи</h2>
      <button class="add-btn" @click="add">+ Добавить</button>
    </div>

    <div class="hint">
      <p class="hint_logo">
        ?
      </p>
      Подсказка для поля «Метка»: вводите метки через `;` (точка с запятой). Максимум 50 символов на метку.
    </div>

    <div class="list">
      <AccountRow
        v-for="acc in accounts"
        :key="acc.id"
        :account="acc"
        @remove="removeAccount"
        @update="onUpdate"
      />
      <div v-if="accounts.length === 0" class="empty">Список пуст — добавьте запись</div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useAccountsStore } from '../stores/accounts';
import AccountRow from './AccountRow.vue';
import { storeToRefs } from 'pinia';

const store = useAccountsStore();
const { accounts } = storeToRefs(store);

function add() {
  const newAcc = store.addEmpty();
}

function removeAccount(id: string) {
  store.remove(id);
}

function onUpdate(id: string, updated: Partial<any>) {
  store.update(id, updated);
}
</script>

<style scoped>
.card { width: 1200px; padding: 12px; border-radius: 8px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); background: #fff; }
.toolbar { display:flex; justify-content:space-between; align-items:center; margin-bottom: 8px; }
.add-btn { padding: 6px 10px; border-radius:6px; cursor:pointer; }
.hint { display: flex; align-items: center; justify-content: flex-start; font-size: 13px; color: #555; margin-bottom: 12px; gap: 10px; }
.hint_logo { width: 20px; height: 22px; border: 1px solid #3632f7; border-radius: 50% ;}
p { padding-left: 12px; padding-top: 6px;}
.list { display:flex; flex-direction:column; gap:10px; }
.empty { color:#888; padding:14px; text-align:center; border: 1px dashed #ddd; border-radius:6px; }
</style>