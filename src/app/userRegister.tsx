import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
  FlatList,
} from "react-native";
import { React, useState } from "react";
import { fontSize, radius, spacing } from "../constants/theme";
import { colors } from "@/constants/colors";

type FormErrors = { name?: string; email?: string };
type FormItem = { id: string; name: string; email: string };

const UserRegister = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FormErrors>({
    name: "sample",
  });
  const [list, setList] = useState<FormItem[]>([]);

  const validateFormInput = () => {
    const e: FormErrors = {};
    if (!name.trim()) {
      e.name = "Name is required";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      e.email = "Invalid email format";
    }
    return e;
  };

  const handleSubmit = () => {
    const e = validateFormInput();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }
    const newItem = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.trim(),
    };
    setList((prev) => [newItem, ...prev]);
    // reset form fields
    setName("");
    setEmail("");
    setErrors({});
  };
  return (
    <KeyboardAvoidingView style={styles.container}>
      <Text style={styles.formTitle}>User Registration</Text>
      <View style={styles.inputFieldContainer}>
        <Text style={styles.inputTitle}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={(enteredName) => setName(enteredName)}
        />
        {errors.name && <Text style={styles.error}>{errors.name}</Text>}
      </View>
      <View style={styles.inputFieldContainer}>
        <Text style={styles.inputTitle}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={(enteredEmail) => setEmail(enteredEmail)}
        />
        {errors.email && <Text style={styles.error}>{errors.email}</Text>}
      </View>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        onPress={handleSubmit}
      >
        <Text style={styles.buttonText}>Register</Text>
      </Pressable>
      <FlatList
        style={styles.list}
        data={list}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyListMessage}>No users registered yet</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.listItemName}>{item.name}</Text>
            <Text style={styles.listItemEmail}>{item.email}</Text>
          </View>
        )}
      />
    </KeyboardAvoidingView>
  );
};

export default UserRegister;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  formTitle: {
    fontSize: fontSize.md,
    fontWeight: "bold",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 10,
    marginBottom: 10,
    width: "100%",
  },
  inputFieldContainer: {
    alignItems: "flex-start",
    marginBottom: spacing.lg,
    width: "100%",
    paddingHorizontal: spacing.lg,
  },
  inputTitle: {
    fontSize: fontSize.sm,
    fontWeight: "bold",
    marginBottom: 5,
    paddingHorizontal: 10,
  },
  error: {
    color: colors.danger,
    fontSize: fontSize.sm,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 10,
    borderRadius: radius.md,
    alignItems: "center",
    margin: spacing.lg,
    alignSelf: "stretch",
    paddingHorizontal: spacing.lg,
  },
  buttonText: {
    color: colors.white,
    fontSize: fontSize.md,
    fontWeight: "bold",
  },
  buttonPressed: {
    backgroundColor: colors.darkGrey,
  },
  list: {
    width: "100%",
    paddingHorizontal: spacing.lg,
  },
  emptyListMessage: {
    fontSize: fontSize.md,
    fontWeight: "bold",
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  listItem: {
    padding: spacing.lg,
  },
  listItemName: {
    fontSize: fontSize.sm,
    fontWeight: "bold",
    marginBottom: spacing.sm,
  },
  listItemEmail: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
  },
});
