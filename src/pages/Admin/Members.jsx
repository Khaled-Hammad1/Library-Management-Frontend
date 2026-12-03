import { useContext, useMemo } from "react";
import { AuthContext } from "../../context/AuthContext";

import { Box, Paper, Typography } from "@mui/material";

import DataGrid, {
  Column,
  Editing,
  Popup,
  Paging,
  Pager,
  Lookup,
  Form,
  SearchPanel,
  FilterRow,
  RequiredRule,
  EmailRule,
  PatternRule,
  StringLengthRule,
  Scrolling,
} from "devextreme-react/data-grid";

import { Item } from "devextreme-react/form";
import CustomStore from "devextreme/data/custom_store";

const base = import.meta.env.VITE_API_URL;

const roles = ["Admin", "Member"];

export default function Members() {
  const { token } = useContext(AuthContext);

  const store = useMemo(() => {
    return new CustomStore({
      key: "id",
      loadMode: "raw",

      // =========================
      // GET - Load Members
      // =========================

      load: async () => {
        const response = await fetch(`${base}/MemberRepo/ListMember`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to load members: ${response.status}`);
        }

        return await response.json();
      },

      // =========================
      // POST - Add Member
      // =========================

      insert: async (values) => {
        const response = await fetch(`${base}/MemberRepo/AddMember`, {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify(values),
        });

        if (!response.ok) {
          throw new Error(`Failed to add member: ${response.status}`);
        }
      },

      // =========================
      // PUT - Update Member
      // =========================

      update: async (key, values) => {
        // Get original member data
        const membersResponse = await fetch(`${base}/MemberRepo/ListMember`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!membersResponse.ok) {
          throw new Error("Failed to load member data");
        }

        const members = await membersResponse.json();

        const oldMember = members.find((member) => member.id === key);

        if (!oldMember) {
          throw new Error("Member not found");
        }

        // Merge original and updated values
        const updatedMember = {
          name: oldMember.name,
          email: oldMember.email,
          phoneNumber: oldMember.phoneNumber,
          membershipId: oldMember.membershipId,
          roleOfMem: oldMember.roleOfMem,
          ...values,
          id: key,
        };

        const response = await fetch(`${base}/MemberRepo/UpdateMember/${key}`, {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify(updatedMember),
        });

        if (!response.ok) {
          throw new Error(`Failed to update member: ${response.status}`);
        }
      },

      // =========================
      // DELETE - Delete Member
      // =========================

      remove: async (key) => {
        const response = await fetch(`${base}/MemberRepo/DeleteMember/${key}`, {
          method: "DELETE",

          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.status === 409) {
          throw new Error(
            "This member cannot be deleted because they have existing borrowing records.",
          );
        }

        if (!response.ok) {
          throw new Error(`Failed to delete member: ${response.status}`);
        }
      },
    });
  }, [token]);

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        maxWidth: "100%",
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontSize: {
            xs: "0.75rem",
            sm: "0.85rem",
          },
          color: "rgb(175, 163, 51)",
        }}
      >
        LIBRARY ADMINISTRATION
      </Typography>

      <Typography
        variant="h6"
        sx={{
          fontSize: {
            xs: "1.125rem",
            sm: "1.5rem",
          },
        }}
      >
        Members List
      </Typography>

      <Typography color="text.secondary">
        Here you can manage the members in the library. You can add new members,
        edit existing ones, or delete members that are no longer needed.
      </Typography>

      <Paper
        sx={{
          mt: 3,
          width: "100%",
          minWidth: 0,
          maxWidth: "100%",
        }}
      >
        <DataGrid
          dataSource={store}
          showBorders={true}
          showRowLines={true}
          showColumnLines={false}
          hoverStateEnabled={true}
          columnAutoWidth={true}
          allowColumnResizing={true}
          errorRowEnabled={true}
          remoteOperations={false}
          width="100%"
          columnHidingEnabled={false}
          columnMinWidth={120}
          wordWrapEnabled={false}
        >
          <Scrolling
            mode="standard"
            showScrollbar="always"
            useNative={false}
            scrollByContent={true}
            scrollByThumb={true}
          />
          {/* Search and Filtering */}

          <SearchPanel
            visible={true}
            width={250}
            placeholder="Search members..."
          />

          <FilterRow visible={true} />

          {/* Pagination */}

          <Paging defaultPageSize={10} />

          <Pager
            visible={true}
            showPageSizeSelector={true}
            allowedPageSizes={[5, 10, 20]}
            showInfo={true}
          />

          {/* Editing */}

          <Editing
            mode="popup"
            allowUpdating={true}
            allowAdding={true}
            allowDeleting={true}
            useIcons={true}
            refreshMode="full"
            confirmDelete={true}
          >
            <Popup
              title="Member Info"
              showTitle={true}
              width="95%"
              maxWidth={700}
              height="auto"
              maxHeight="90vh"
            />

            <Form>
              <Item itemType="group" colCount={2} colSpan={2}>
                <Item dataField="name" />

                <Item dataField="email" />

                <Item dataField="phoneNumber" />

                <Item dataField="roleOfMem" />

                <Item
                  dataField="password"
                  editorType="dxTextBox"
                  editorOptions={{
                    mode: "password",
                  }}
                />
              </Item>
            </Form>
          </Editing>

          {/* Columns */}

          <Column dataField="name" caption="Name">
            <RequiredRule />
          </Column>

          <Column dataField="email" caption="Email">
            <RequiredRule />
            <EmailRule message="Invalid email address" />
          </Column>

          <Column dataField="phoneNumber" caption="Phone Number">
            <RequiredRule />

            <PatternRule
              pattern={/^[0-9]{10}$/}
              message="Phone number must contain 10 digits"
            />
          </Column>

          <Column dataField="membershipId" caption="Membership ID" width={170}>
            <RequiredRule />
          </Column>

          <Column dataField="roleOfMem" caption="Role">
            <Lookup dataSource={roles} />
            <RequiredRule />
          </Column>

          <Column
            dataField="password"
            visible={false}
            showInColumnChooser={false}
            allowFiltering={false}
            allowSearching={false}
            allowSorting={false}
          >
            <StringLengthRule
              min={8}
              message="Password must contain at least 8 characters"
            />
          </Column>
        </DataGrid>
      </Paper>
    </Box>
  );
}
