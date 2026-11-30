import { Type, type Static } from "@sinclair/typebox";

export const CreateExhibitSchema = Type.Object({
  title: Type.String({ minLength: 1 }),
  description: Type.String(),
  active: Type.Boolean(),
});

export const ExhibitSchema = Type.Object({
  ...CreateExhibitSchema.properties,
  id: Type.String(),
});

export type CreateExhibit = Static<typeof CreateExhibitSchema>;
export type Exhibit = Static<typeof ExhibitSchema>;