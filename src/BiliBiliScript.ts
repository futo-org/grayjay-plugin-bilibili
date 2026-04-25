import type { BiliBiliSource } from "./types.js"
import { enable, disable, saveState } from "./enable.js"
import { getHome } from "./home.js"
import { searchSuggestions, search, getSearchCapabilities, searchPlaylists } from "./search.js"
import { isContentDetailsUrl, getContentDetails } from "./content.js"
import { isChannelUrl, getChannel, searchChannels } from "./channel.js"
import { getChannelContents, getChannelCapabilities, searchChannelContents, getSearchChannelContentsCapabilities, getChannelPlaylists } from "./channel_contents.js"
import { isPlaylistUrl, getPlaylist } from "./playlists.js"
import { getComments, getSubComments, getLiveChatWindow } from "./comments.js"
import { getUserSubscriptions, getUserPlaylists } from "./user.js"

const local_source: BiliBiliSource = {
    enable,
    disable,
    saveState,
    getHome,
    searchSuggestions,
    search,
    getSearchCapabilities,
    isContentDetailsUrl,
    getContentDetails,
    isChannelUrl,
    getChannel,
    getChannelContents,
    getChannelCapabilities,
    searchChannelContents,
    getSearchChannelContentsCapabilities,
    getChannelPlaylists,
    searchChannels,
    getComments,
    getSubComments,
    isPlaylistUrl,
    getPlaylist,
    searchPlaylists,
    getLiveChatWindow,
    getUserPlaylists,
    getUserSubscriptions
}

init_source(local_source)

function init_source<
    T extends { readonly [key: string]: string },
    S extends string,
    ChannelTypes extends FeedType,
    SearchTypes extends FeedType,
    ChannelSearchTypes extends FeedType
>(local_source: Source<T, S, ChannelTypes, SearchTypes, ChannelSearchTypes, unknown>) {
    for (const method_key of Object.keys(local_source)) {
        // @ts-expect-error assign to readonly constant source object
        source[method_key] = local_source[method_key]
    }
}
