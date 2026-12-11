// SPDX-FileCopyrightText: © 2019 EteSync Authors
// SPDX-License-Identifier: GPL-3.0-only

import * as React from "react";

import { View, TextInputInstance } from "react-native";
import { Switch, HelperText, Paragraph, TouchableRipple } from "react-native-paper";


import Row from "../widgets/Row";
import TextInput from "../widgets/TextInput";

import PasswordInput from "../widgets/PasswordInput";
import FormButton from "../widgets/FormButton";
import LinkButton from "../widgets/LinkButton";
import { validateServerUrl } from "../helpers";
import * as C from "../constants";

interface FormErrors {
  username?: string;
  password?: string;
  server?: string;
}

// Can be used to force always showing advance
const alwaysShowAdvanced = false;

interface PropsType {
  onSubmit: (username: string, password: string, serverUrl: string) => void;
}

export default function LoginForm(props: PropsType) {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [server, setServer] = React.useState("");
  const [showAdvanced, setShowAdvanced] = React.useState(alwaysShowAdvanced);
  const [errors, setErrors] = React.useState<FormErrors>({});

  const usernameRef = React.useRef<TextInputInstance>(null);
  const passwordRef = React.useRef<TextInputInstance>(null);
  const serverRef = React.useRef<TextInputInstance>(null);

  function onSubmit() {
    // The hosted server unless the user gave theirs under the advanced settings
    const customServer = (showAdvanced) ? server.trim() : "";
    const serverUrl = customServer || C.defaultServerUrl;

    const errors: FormErrors = {};
    const fieldRequired = "This field is required!";
    if (!username) {
      errors.username = fieldRequired;
    } else if (username.includes("@")) {
      errors.username = "Please use your username (not email)";
    }
    if (!password) {
      errors.password = fieldRequired;
    }

    const serverError = (customServer) ? validateServerUrl(customServer) : undefined;
    if (serverError) {
      errors.server = serverError;
      // The field is under the advanced settings, so show it with its error
      setShowAdvanced(true);
    }

    setErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    props.onSubmit(username, password, serverUrl);
  }

  return (
    <>
      <View>
        <TextInput
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username"
          autoFocus
          returnKeyType="next"
          onSubmitEditing={() => (passwordRef.current)!.focus()}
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

        <PasswordInput
          autoComplete="password"
          returnKeyType={showAdvanced ? "next" : undefined}
          onSubmitEditing={() => serverRef.current?.focus()}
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
        <HelperText type="info" visible={!showAdvanced}>
          Uses the Ciphwren server unless you set your own under Advanced settings.
        </HelperText>

        {showAdvanced && (
          <>
            <TextInput
              keyboardType="url"
              textContentType="URL"
              autoCapitalize="none"
              autoCorrect={false}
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
          </>
        )}
        <HelperText
          type="error"
          visible={false}
        >
          <React.Fragment />
        </HelperText>

        <FormButton
          onPress={onSubmit}
        >
          Log In
        </FormButton>
        <View style={{ alignItems: "center", marginTop: 10 }}>
          <LinkButton to={C.forgotPassword} external>Forgot password?</LinkButton>
        </View>
      </View>
    </>
  );
}
