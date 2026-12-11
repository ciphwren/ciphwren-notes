// SPDX-FileCopyrightText: © 2019 EteSync Authors
// SPDX-License-Identifier: GPL-3.0-only

import * as React from "react";

import * as Etebase from "etebase";

import { Linking, View, TextInputInstance } from "react-native";
import { Switch, Text, HelperText, Paragraph, TouchableRipple } from "react-native-paper";

import { Headline } from "../widgets/Typography";
import ScrollView from "../widgets/ScrollView";
import Container from "../widgets/Container";
import TextInput from "../widgets/TextInput";
import PasswordInput from "../widgets/PasswordInput";
import Alert from "../widgets/Alert";
import Row from "../widgets/Row";
import FormButton from "../widgets/FormButton";

import { useAsyncDispatch } from "../store";

import { login } from "../store/actions";
import { enforcePasswordRules, validateServerUrl } from "../helpers";
import * as C from "../constants";

import { useCredentials } from "../credentials";
import LinkButton from "../widgets/LinkButton";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../RootStackParamList";

interface FormErrors {
  username?: string;
  email?: string;
  password?: string;
  server?: string;

  general?: string;
}

type NavigationProp = StackNavigationProp<RootStackParamList, "Signup">;

// Can be used to force always showing advance
const alwaysShowAdvanced = false;

export default React.memo(function SignupScreen() {
  const etebase = useCredentials();
  const dispatch = useAsyncDispatch();
  const navigation = useNavigation<NavigationProp>();
  const [username, setUsername] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [server, setServer] = React.useState("");
  const [showAdvanced, setShowAdvanced] = React.useState(alwaysShowAdvanced);
  const [loading, setLoading] = React.useState(false);
  const [errors, setErrors] = React.useState<FormErrors>({});

  const usernameRef = React.useRef<TextInputInstance>(null);
  const emailRef = React.useRef<TextInputInstance>(null);
  const passwordRef = React.useRef<TextInputInstance>(null);
  const serverRef = React.useRef<TextInputInstance>(null);

  async function onSubmit() {
    // Only reached with the advanced settings on: the hosted server's accounts are made in its dashboard
    const serverUrl = server.trim();

    const errors: FormErrors = {};
    const fieldRequired = "This field is required!";
    if (!email) {
      errors.email = fieldRequired;
    } else if (!email.includes("@")) {
      errors.email = "Valid email address required.";
    }
    if (!username) {
      errors.username = fieldRequired;
    }
    if (!password) {
      errors.password = fieldRequired;
    } else {
      const passwordRulesError = enforcePasswordRules(password);
      if (passwordRulesError) {
        errors.password = passwordRulesError;
      }
    }

    const serverError = (serverUrl) ? validateServerUrl(serverUrl) : fieldRequired;
    if (serverError) {
      errors.server = serverError;
    }

    setErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setLoading(true);
    try {
      const user: Etebase.User = {
        username,
        email,
      };
      const etebase = await Etebase.Account.signup(user, password, serverUrl);
      dispatch(login(etebase));
      navigation.navigate("AccountWizard");
    } catch (e) {
      if ((e instanceof Etebase.HttpError) && (e.content)) {
        let found = false;
        if (e.content.errors) {
          for (const field of e.content.errors) {
            if (field.field === "user.username") {
              errors.username = field.detail;
              found = true;
            } else if (field.field === "user.email") {
              errors.email = field.detail;
              found = true;
            } else if (!field.field) {
              errors.general = field.detail;
              found = true;
            }
          }
        }

        if (!found) {
          errors.general = e.content.detail ?? e.toString();
        }
      } else {
        errors.general = e.toString();
      }
      setErrors(errors);
    } finally {
      setLoading(false);
    }
  }

  if (etebase) {
    return <React.Fragment />;
  }

  return (
    <ScrollView keyboardAware>
      <Container>
        <Headline>Signup</Headline>
        <View style={{ alignItems: "center", flexDirection: "row" }}>
          <Text> or </Text><LinkButton to="/login">log in to your account</LinkButton>
        </View>

        <TouchableRipple
          onPress={() => setShowAdvanced(!showAdvanced)}
        >
          <Row style={{ paddingVertical: 8, justifyContent: "space-between" }}>
            <Paragraph>Advanced settings</Paragraph>
            <View pointerEvents="none">
              <Switch value={showAdvanced} />
            </View>
          </Row>
        </TouchableRipple>

        {!showAdvanced && (
          <View>
            <Paragraph style={{ marginVertical: 10 }}>
              Accounts on the Ciphwren server are made on ciphwren.com. Have your own Etebase server? Turn on Advanced settings to sign up there.
            </Paragraph>
            <FormButton
              onPress={() => { Linking.openURL(C.signupUrl) }}
            >
              Sign up on ciphwren.com
            </FormButton>
          </View>
        )}

        {showAdvanced && (
          <View>
            <TextInput
              keyboardType="url"
              textContentType="URL"
              autoCapitalize="none"
              autoCorrect={false}
              autoFocus
              returnKeyType="next"
              onSubmitEditing={() => usernameRef.current!.focus()}
              error={!!errors.server}
              label="Server URL"
              accessibilityLabel="Server URL"
              value={server}
              placeholder="E.g. https://etebase.example.com"
              onChangeText={setServer}
              ref={serverRef}
            />
            <HelperText
              type="error"
              visible={!!errors.server}
            >
              {errors.server}
            </HelperText>

            <TextInput
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="username"
              returnKeyType="next"
              onSubmitEditing={() => emailRef.current!.focus()}
              ref={usernameRef}
              error={!!errors.username}
              onChangeText={setUsername}
              label="Username"
              accessibilityLabel="Username"
              value={username}
            />
            <HelperText
              type="error"
              visible={!!errors.username}
            >
              {errors.username}
            </HelperText>
  
            <TextInput
              autoCapitalize="none"
              keyboardType="email-address"
              textContentType="emailAddress"
              autoCorrect={false}
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current!.focus()}
              ref={emailRef}
              error={!!errors.email}
              onChangeText={setEmail}
              label="Email address"
              accessibilityLabel="Email address"
              value={email}
            />
            <HelperText
              type="error"
              visible={!!errors.email}
            >
              {errors.email}
            </HelperText>
  
  
            <PasswordInput
              autoComplete="password"
              ref={passwordRef}
              error={!!errors.password}
              label="Password"
              accessibilityLabel="Password"
              value={password}
              onChangeText={setPassword}
            />
            <HelperText
              type="error"
              visible={!!errors.password}
            >
              {errors.password}
            </HelperText>
            <HelperText
              type="error"
              visible={false}
            >
              <React.Fragment />
            </HelperText>
  
            {errors.general && (
              <Alert severity="error" style={{ marginBottom: 10 }}>{errors.general}</Alert>
            )}
  
            <Alert
              style={{ marginBottom: 10 }}
              severity="warning"
            >
              Please make sure you remember your password, as it can't be recovered if lost!
            </Alert>
  
            <FormButton
              onPress={onSubmit}
              disabled={loading}
              loading={loading}
            >
              Signup
            </FormButton>
          </View>
        )}
      </Container>
    </ScrollView>
  );
});
