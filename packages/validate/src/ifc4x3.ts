/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */

/**
 * `@ifc-lite/validate/ifc4x3`: the IFC4X3 release on its own, for bundlers
 * without code splitting that would otherwise inline all three releases.
 */

import type { ValidationReport } from './engine/findings.js';
import { validateModel, type ValidateOptions } from './engine/validate.js';
import { SCHEMA } from './generated/ifc4x3/index.js';
import { Model } from './runtime/model.js';

export { SCHEMA };
export type { FindingCategory, ValidationFinding, ValidationReport } from './engine/findings.js';
export type { ValidateOptions } from './engine/validate.js';

/** Validate an IFC4X3 (including IFC4X3_ADD2) STEP text. */
export function validateIfc4x3StepText(text: string, options: ValidateOptions = {}): ValidationReport {
  return validateModel(Model.fromStepText(text, SCHEMA), { headerText: text, ...options });
}
