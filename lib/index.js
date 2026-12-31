import { definePlugin, defineType, set, unset } from "sanity";
import React from "react";
import { Autocomplete, Avatar, Box, Card, Flex, Text } from "@sanity/ui";
import { UsersIcon } from "@sanity/icons";
import { useProjectUsers } from "sanity-plugin-utils";
import { jsx, jsxs } from "react/jsx-runtime";
function Option(props) {
	let { displayName, imageUrl } = props.payload;
	return /* @__PURE__ */ jsx(Card, {
		as: "button",
		children: /* @__PURE__ */ jsxs(Flex, {
			align: "center",
			children: [/* @__PURE__ */ jsx(Box, {
				paddingLeft: 3,
				paddingY: 1,
				children: /* @__PURE__ */ jsx(Avatar, {
					alt: displayName ?? "",
					src: imageUrl ?? "",
					size: 1,
					style: { opacity: imageUrl ? 1 : .1 }
				})
			}), /* @__PURE__ */ jsx(Box, {
				flex: 1,
				paddingX: 3,
				paddingY: 1,
				children: /* @__PURE__ */ jsx(Text, { children: displayName })
			})]
		})
	});
}
function UserSelectAutocomplete(props) {
	let { value, id, onChange, readOnly } = props, projectUsers = useProjectUsers({ apiVersion: "2023-01-01" }), handleChange = React.useCallback((userId) => onChange(userId ? set(userId) : unset()), [onChange]), handleFilterOption = React.useCallback((query, option) => option.payload.displayName.toLowerCase().indexOf(query.toLowerCase()) > -1, []), userList = projectUsers?.length ? projectUsers.filter((user) => !user.displayName.includes("(Robot)")) : [], userRender = userList.find((user) => user.id === value)?.displayName ?? `No user found with this ID: ${value}`;
	return /* @__PURE__ */ jsx(Autocomplete, {
		icon: UsersIcon,
		radius: 1,
		id: `user-select-${id}`,
		filterOption: handleFilterOption,
		openButton: !0,
		options: userList.map((user) => ({
			key: user.id,
			value: user.id,
			payload: user
		})),
		onChange: handleChange,
		readOnly,
		renderOption: Option,
		renderValue: () => userList?.length > 0 && value && userRender ? userRender : "",
		padding: 3,
		fontSize: 2,
		placeholder: props.schemaType.type?.placeholder ?? "Search Users",
		value: value ?? ""
	});
}
const userSelect$1 = defineType({
	name: "userSelect",
	type: "string",
	components: { input: UserSelectAutocomplete }
}), userSelect = definePlugin(() => ({
	name: "sanity-plugin-user-select-input",
	schema: { types: [userSelect$1] }
}));
export { userSelect };

//# sourceMappingURL=index.js.map