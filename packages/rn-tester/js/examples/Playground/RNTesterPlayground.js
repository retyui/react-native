/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

import type {RNTesterModuleExample} from '../../types/RNTesterTypes';

import RNTesterText from '../../components/RNTesterText';
import * as React from 'react';
import {StyleSheet, TextInput, View} from 'react-native';

// Tap each input. The soft keyboard should stay hidden for both, because both
// set showSoftInputOnFocus={false}.
//
// Actual: keyboardType="numeric" keeps it hidden. inputMode="numeric" shows it.
function Playground() {
  return (
    <View style={styles.container}>
      <RNTesterText>
        keyboardType="numeric" + showSoftInputOnFocus=false (keyboard hidden)
      </RNTesterText>
      <TextInput
        keyboardType="numeric"
        showSoftInputOnFocus={false}
        style={styles.input}
      />
      <RNTesterText>
        inputMode="numeric" + showSoftInputOnFocus=false (keyboard shown)
      </RNTesterText>
      <TextInput
        inputMode="numeric"
        showSoftInputOnFocus={false}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  input: {
    borderWidth: 1,
    marginBottom: 20,
    padding: 8,
  },
});

export default {
  title: 'Playground',
  name: 'playground',
  description: 'Test out new features and ideas.',
  render: (): React.Node => <Playground />,
} as RNTesterModuleExample;
