<template>
  <div class="row">
    <div class="fields">
      <div class="field">
        <label>Метка</label>
        <input
          type="text"
          :value="local.labelsRaw"
          maxlength="50x"
          @input="onLabelsRawInput"
          @blur="onLabelsBlur"
        />
        <div class="small">Пример: admin;support;team</div>
      </div>

      <div class="field">
        <label>Тип записи</label>
        <select v-model="local.type" @change="onTypeChange">
          <option value="LDAP">LDAP</option>
          <option value="Локальная">Локальная</option>
        </select>
      </div>

      <div class="field">
        <label>Логин <span class="required">*</span></label>
        <input 
          type="text"
          v-model="local.login"
          @blur="validateLogin"
          :class="{ invalid: errors.login }"
          maxlength="100"
        />
        <div v-if="errors.login" class="error">Обязательное поле. Максимум 100 символов.</div>
      </div>

      <div class="field" v-if="local.type === 'Локальная'">
        <label>Пароль <span class="required">*</span></label>
        <input class="field_password"
          type="password"
          v-model="local.passwordInput"
          @blur="validatePassword"
          :class="{ invalid: errors.password }"
          maxlength="100"
        />
        <div v-if="errors.password" class="error">Обязательное поле. Максимум 100 символов.</div>
      </div>
    </div>

    <div class="actions">
      <button class="delete" @click="$emit('remove', account.id)">Удалить</button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, toRefs, watch } from 'vue';
import type { Account } from '../types';
import { computed } from 'vue';

interface Props { account: Account }
const props = defineProps<Props>();
const emit = defineEmits<{
  (e: 'remove', id: string): void;
  (e: 'update', id: string, payload: Partial<Account>): void;
}>();


const local = reactive({
  id: props.account.id,
  labelsRaw: props.account.labelsRaw ?? (props.account.labels?.map(l=>l.text).join(';') ?? ''),
  type: props.account.type,
  login: props.account.login,
  passwordInput: props.account.password ?? '',
});


const errors = reactive({
  login: false,
  password: false,
});

function parseLabels(raw: string) {
  if (!raw) return [];
  return raw.split(';').map(s => s.trim()).filter(Boolean).slice(0, 100).map(text => ({ text: text.slice(0,50) }));
}

function validateLogin() {
  const val = (local.login ?? '').trim();
  errors.login = !(val.length > 0 && val.length <= 100);
  if (!errors.login) {
    commit({ login: val });
  } else {
    commit({ login: local.login });
  }
}

function validatePassword() {
  if (local.type !== 'Локальная') {
    errors.password = false;
    commit({ password: null });
    return;
  }
  const val = (local.passwordInput ?? '');
  errors.password = !(val.length > 0 && val.length <= 100);
  if (!errors.password) commit({ password: val });
  else commit({ password: local.passwordInput });
}

function onTypeChange() {
  if (local.type === 'LDAP') {
    local.passwordInput = '';
    commit({ type: 'LDAP', password: null });
  } else {
    commit({ type: 'Локальная' });
  }
}

function onLabelsRawInput(e: Event) {
  const t = e.target as HTMLInputElement;
  local.labelsRaw = t.value;
}

function onLabelsBlur() {
  const parsed = parseLabels(local.labelsRaw);
  commit({ labels: parsed, labelsRaw: local.labelsRaw });
}

function commit(payload: Partial<Account>) {
  emit('update', local.id, payload);
}

</script>

<style scoped>
.row { display:flex; justify-content:space-between; align-items:flex-start; padding:12px; border:1px solid #eee; border-radius:8px; }
.fields { display:flex; gap:12px; flex:1; flex-wrap:wrap; }
.field { display:flex; flex-direction:column; min-width:180px; }
.field:last-child { width: calc(187px + 187px + 12px);}
.field_password {max-width: 169px;}
.field input, .field select { padding:8px; border-radius:6px; border:1px solid #ccc; }
.small { font-size:12px; color:#666; margin-top:6px; }
.actions { margin-left:12px; display:flex; align-items:flex-start; }
.delete { background:#ffefef; border:1px solid #f5bcbc; padding:6px 10px; border-radius:6px; cursor:pointer; }
.required { color: red; margin-left:4px; }
.invalid { border-color: red !important; }
.error { color:red; font-size:12px; margin-top:6px; }
</style>