import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

type FormErrors = { name?: string; email?: string };
type FormItem = { id: string; name: string; email: string };

export default function FormSubmitter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [list, setList] = useState<FormItem[]>([]);

  const validate = () => {
    const e: FormErrors = {};
    if (!name.trim()) e.name = "姓名不能为空";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "邮箱格式不对";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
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
    setName("");
    setEmail("");
    setErrors({});
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.title}>添加用户</Text>

      <TextInput
        style={styles.input}
        placeholder="姓名"
        value={name}
        onChangeText={setName}
      />
      {errors.name && <Text style={styles.error}>{errors.name}</Text>}

      <TextInput
        style={styles.input}
        placeholder="邮箱"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      {errors.email && <Text style={styles.error}>{errors.email}</Text>}

      {/* Pressable:用 style 的函数形式拿到 pressed 状态做按下反馈 */}
      <Pressable
        onPress={handleSubmit}
        style={({ pressed }) => [styles.btn, pressed && styles.btnPressed]}
      >
        <Text style={styles.btnText}>Submit</Text>
      </Pressable>

      <FlatList
        style={{ marginTop: 20 }}
        data={list}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>还没有数据</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.rowName}>{item.name}</Text>
            <Text style={styles.rowEmail}>{item.email}</Text>
          </View>
        )}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  title: { fontSize: 22, fontWeight: "600", marginBottom: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 4,
    fontSize: 16,
  },
  error: { color: "red", marginBottom: 8, fontSize: 13 },
  btn: {
    backgroundColor: "#4f46e5",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  btnPressed: { backgroundColor: "#3730a3" }, // 按下时变深,等价 TouchableOpacity 的透明度反馈
  btnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  row: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  rowName: { fontSize: 16, fontWeight: "500" },
  rowEmail: { fontSize: 14, color: "#666" },
  empty: { textAlign: "center", color: "#999", marginTop: 20 },
});
