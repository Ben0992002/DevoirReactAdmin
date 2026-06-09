import {
  List,
  Datagrid,
  TextField,
  NumberField,
  BooleanField,
  ReferenceField,
  FunctionField,
  SearchInput,
  SelectInput,
  NullableBooleanInput,
  EditButton,
  DeleteButton,
} from "react-admin";

const internFilters = [
  <SearchInput source="q" alwaysOn />,
  <SelectInput
    source="department"
    label="Département"
    choices={[
      { id: "Informatique", name: "Informatique" },
      { id: "Marketing", name: "Marketing" },
      { id: "RH", name: "RH" },
      { id: "Finance", name: "Finance" },
    ]}
  />,
  <NullableBooleanInput source="isRemunerate" label="Rémunéré ?" />
];

export const InternList = () => (
  <List filters={internFilters}>
    <Datagrid rowClick="show">
      <FunctionField
        label="Stagiaire"
        render={(record: any) => `${record.firstname} ${record.lastname}`}
      />

      <TextField source="email" label="Email" />
      <TextField source="department" label="Département" />

      <NumberField
        source="remuneration"
        label="Rémunération"
        options={{ style: "currency", currency: "EUR" }}
      />

      <BooleanField source="isRemunerate" label="Rémunéré" />

      <ReferenceField source="managerId" reference="employees" label="Manager">
        <FunctionField
          render={(record: any) => record ? `${record.firstname} ${record.lastname}` : ""}
        />
      </ReferenceField>

      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);