/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */

import type { Line2D, Point2D } from '../types.js';
import type { PlanSymbol } from '../symbols/opening-symbols.js';
import type { PlanDimensionChain } from './dimensions/types.js';

/** A room boundary drawn as plan linework. */
export interface PlanRoomSymbol {
  kind: 'space';
  entityId: number;
  ifcType: string;
  modelIndex: number;
  lines: Line2D[];
}

export type PlanSymbolKind = PlanSymbol['kind'] | PlanRoomSymbol['kind'];

/** A text label placed in drawing space. */
export interface PlanLabel {
  kind: 'space';
  entityId: number;
  modelIndex: number;
  text: string;
  position: Point2D;
}

/** What `generateStoreyPlan` adds to a drawing beyond `planSymbols`: room boundaries, labels and, with its `dimensions` option, dimension chains. */
export interface PlanAnnotations {
  planRooms: PlanRoomSymbol[];
  planLabels: PlanLabel[];
  planDimensions: PlanDimensionChain[];
}
