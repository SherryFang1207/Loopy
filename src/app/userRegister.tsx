import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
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
      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Register</Text>
      </Pressable>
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
});
