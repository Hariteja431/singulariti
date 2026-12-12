"use client";

import React from 'react';
import { ToolRegistryItem } from '../../registry/types';
import { GifMakerContainer } from '../tools/animation/GifMakerContainer';
import { ToolEngine } from './ToolEngine';

interface AnimationEngineProps {
  tool: ToolRegistryItem;
}

export function AnimationEngine({ tool }: AnimationEngineProps) {
  if (tool.id === 'gif-maker') {
    return <GifMakerContainer tool={tool} />;
  }

  return <ToolEngine tool={tool} />;
}
