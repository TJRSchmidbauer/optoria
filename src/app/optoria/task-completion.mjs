/* SPDX-License-Identifier: Apache-2.0. Completion records evidence of work, not a grade. */
import { checkNumber } from './numeric.mjs';
export function recordComplete(task, record) {
  return !!(task && record.started && record.answer?.trim()
    && (!task.puzzle?.goals?.length || record.solved)
    && (!task.numeric || (record.numericChecked && checkNumber(record.numericAnswer, task.numeric) === 'correct')));
}
