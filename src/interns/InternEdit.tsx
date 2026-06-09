import {
  Edit,
  SimpleForm,
  TextInput,
  SelectInput,
  BooleanInput,
  NumberInput,
  ReferenceInput,
  required,
  email,
  useRecordContext,
} from "react-admin";
import { useWatch } from "react-hook-form";

const InternTitle = () => {
  const record = useRecordContext();
  return (
    <span>
      {record ? `Modifier : ${record.firstname} ${record.lastname}` : "Modifier le stagiaire"}
    </span>
  );
};

const validateRemuneration = (value: any, allValues: any) => {
  if (allValues.isRemunerate && (value === undefined || value === null || value === '')) {
    return "La rémunération est obligatoire si le stagiaire est rémunéré.";
  }
  return undefined;
};

const InternFormFields = () => {
  const currentDepartment = useWatch({ name: "department" });

  return (
    <>
      <TextInput source="firstname" label="Prénom" validate={required()} />
      <TextInput source="lastname" label="Nom" validate={required()} />
      <TextInput source="email" label="Email" validate={[required(), email()]} />

      <SelectInput
        source="department"
        label="Département"
        validate={required()}
        choices={[
          { id: "Informatique", name: "Informatique" },
          { id: "Marketing", name: "Marketing" },
          { id: "RH", name: "RH" },
          { id: "Finance", name: "Finance" },
        ]}
      />

      <BooleanInput source="isRemunerate" label="Est rémunéré ?" />

      <NumberInput
        source="remuneration"
        label="Rémunération (€)"
        validate={validateRemuneration}
      />

      <ReferenceInput
        source="managerId"
        reference="employees"
        label="Manager"
        filter={{
          department: currentDepartment || "Aucun",
          active: true,
        }}
        validate={required()}
      >
        <SelectInput optionText={(record) => `${record.firstname} ${record.lastname}`} />
      </ReferenceInput>
    </>
  );
};

export const InternEdit = () => {
  return (
    <Edit title={<InternTitle />}>
      <SimpleForm>
        <InternFormFields />
      </SimpleForm>
    </Edit>
  );
};