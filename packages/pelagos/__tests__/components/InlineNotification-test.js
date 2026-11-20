import {useLayoutEffect, useRef, useState} from 'react';
import {shallow} from 'enzyme';

import InlineNotification from '../../src/components/InlineNotification';
import addResizeObserver from '../../src/functions/addResizeObserver';

jest.unmock('../../src/components/InlineNotification');

global.document = {documentElement: 'root'};

describe('InlineNotification', () => {
	describe('rendering', () => {
		it('renders expected elements', () => {
			const wrapper = shallow(<InlineNotification type="info" text="Test of notification" />);
			expect(wrapper.getElement()).toMatchSnapshot();
		});

		it('renders expected elements when title is set', () => {
			const wrapper = shallow(<InlineNotification type="info" title="Test title" text="Test of notification" />);
			expect(wrapper.getElement()).toMatchSnapshot();
		});

		it('renders expected elements when className is set', () => {
			const wrapper = shallow(<InlineNotification className="TestClass" type="info" text="Test of notification" />);
			expect(wrapper.getElement()).toMatchSnapshot();
		});

		it('renders expected elements when onClose is set', () => {
			const wrapper = shallow(<InlineNotification type="info" text="Test of notification" onClose={jest.fn()} />);
			expect(wrapper.getElement()).toMatchSnapshot();
		});

		it('renders expected elements when onAction and actionText are set', () => {
			const wrapper = shallow(
				<InlineNotification type="info" text="Test of notification" actionText="Test action" onAction={jest.fn()} />
			);
			expect(wrapper.getElement()).toMatchSnapshot();
		});

		it('renders expected elements when actionText, onAction, and onClose are set', () => {
			const wrapper = shallow(
				<InlineNotification
					type="info"
					text="Test of notification"
					actionText="Test action"
					onAction={jest.fn()}
					onClose={jest.fn()}
				/>
			);
			expect(wrapper.getElement()).toMatchSnapshot();
		});

		it('renders expected elements when the action button is wrapped', () => {
			useState.mockReturnValueOnce([true, jest.fn()]);
			const wrapper = shallow(
				<InlineNotification type="info" text="Test of notification" actionText="Test action" onAction={jest.fn()} />
			);
			expect(wrapper.getElement()).toMatchSnapshot();
		});

		it('allows overriding the role', () => {
			const wrapper = shallow(
				<InlineNotification type="info" text="Test of notification" role="alert" onClose={jest.fn()} />
			);
			expect(wrapper.getElement()).toMatchSnapshot();
		});
	});

	describe('behaviour', () => {
		it('calls onAction when the action button is clicked', () => {
			const onAction = jest.fn();
			const wrapper = shallow(
				<InlineNotification type="info" text="Test of notification" actionText="Test action" onAction={onAction} />
			);
			wrapper.find('Button').simulate('click');
			expect(onAction.mock.calls).toEqual([[]]);
		});

		it('calls onClose when the close button is clicked', () => {
			const onClose = jest.fn();
			const wrapper = shallow(<InlineNotification type="info" text="Test of notification" onClose={onClose} />);
			wrapper.find('button').simulate('click');
			expect(onClose.mock.calls).toEqual([[]]);
		});

		it('adds an effect which does not add a resize observer if there is no action button', () => {
			shallow(<InlineNotification type="info" text="Test of notification" onClose={jest.fn()} />);
			expect(useLayoutEffect.mock.calls).toEqual([[expect.any(Function), [false]]]);
			expect(useLayoutEffect.mock.calls[0][0]()).toBeUndefined();
			expect(addResizeObserver).not.toHaveBeenCalled();
		});

		it('adds an effect which sets narrow and adds a resize observer if there is an action button', () => {
			const setNarrow = jest.fn();
			const disconnect = jest.fn();
			const current = {getBoundingClientRect: jest.fn().mockReturnValue({width: 479})};
			global.getComputedStyle = jest.fn().mockReturnValue({fontSize: '16px'});
			useState.mockReturnValueOnce([false, setNarrow]);
			useRef.mockReturnValueOnce({current});
			addResizeObserver.mockReturnValueOnce(disconnect);
			shallow(
				<InlineNotification type="info" text="Test of notification" actionText="Test action" onAction={jest.fn()} />
			);
			expect(useLayoutEffect.mock.calls).toEqual([[expect.any(Function), [true]]]);
			expect(useLayoutEffect.mock.calls[0][0]()).toBe(disconnect);
			expect(setNarrow.mock.calls).toEqual([[true]]);
			expect(addResizeObserver.mock.calls).toEqual([[current, expect.any(Function)]]);
			const resize = addResizeObserver.mock.calls[0][1];
			setNarrow.mockClear();

			const entry = (inlineSize) => ({borderBoxSize: [{inlineSize}]});
			resize(undefined, entry(479));
			resize(undefined, entry(480));
			resize(undefined, entry(800));
			expect(setNarrow.mock.calls).toEqual([[true], [false], [false]]);
		});

		it('adds an effect which uses the root font size to calculate the width limit', () => {
			const setNarrow = jest.fn();
			const current = {getBoundingClientRect: jest.fn().mockReturnValue({width: 500})};
			global.getComputedStyle = jest.fn().mockReturnValue({fontSize: '20px'});
			useState.mockReturnValueOnce([false, setNarrow]);
			useRef.mockReturnValueOnce({current});
			shallow(
				<InlineNotification type="info" text="Test of notification" actionText="Test action" onAction={jest.fn()} />
			);
			useLayoutEffect.mock.calls[0][0]();
			expect(global.getComputedStyle.mock.calls).toEqual([['root']]);
			expect(setNarrow.mock.calls).toEqual([[true]]);
		});
	});
});
