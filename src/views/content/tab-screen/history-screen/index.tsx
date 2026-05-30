import { Text, View } from 'react-native';
import React from 'react';
import { HistoryScreenStyles as styles } from './styles';
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import useHistoryScreenViewModel from '../../../../viewmodels/content-viewmodels/history/useHistoryScreenViewModel';
import FilterIcon from '@svgs/filter.svg';
import { colors, IconProps } from '../../../../theme';
import IconButton from '../../../../components/icon-button/IconButton';
import ToggleButton from '../../../../components/toggle-button/ToggleButton';

const HistoryScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef, selectedType, setSelectedType } =
        useHistoryScreenViewModel();
    return (
        <ContentLayout
            {...{
                screenName: 'History',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                enableRefresh: true,
                headerChildren: (
                    <IconButton
                        {...{
                            onPress: () => {
                                console.log('filter btn click');
                            },
                        }}
                    >
                        <FilterIcon
                            {...IconProps(17)}
                            fill={colors.np_primary}
                        />
                    </IconButton>
                ),
                headerBottomContent: (
                    <ToggleButton
                        options={[
                            { label: 'Pay In', value: 'payin' },
                            { label: 'Pay Out', value: 'payout' },
                        ]}
                        value={selectedType}
                        onChange={setSelectedType}
                    />
                ),
            }}
        >
            <View>
                <Text style={styles.np_text}>
                    \helo Lorem ipsum dolor, sit amet consectetur adipisicing
                    elit. Facilis aspernatur eius, culpa porro quasi distinctio
                    maxime totam delectus maiores pariatur ipsum, quis dolores
                    sint ab sequi tempora excepturi accusantium debitis rem
                    quibusdam consequatur esse iste vel nobis. Impedit illo
                    recusandae similique culpa odit, suscipit quasi repellat
                    quia saepe ipsam temporibus doloremque minima voluptatum
                    mollitia, omnis aliquid facere. Temporibus itaque eum
                    eveniet repellat aliquam, dolores consequatur laborum sequi
                    nostrum fugiat, tenetur quaerat adipisci nesciunt,
                    consectetur esse molestiae qui ut. Reiciendis, qui! Quod
                    dicta enim exercitationem, ipsa beatae architecto, minima
                    expedita est nostrum ipsam, molestias laboriosam totam. Aut,
                    at? Voluptas esse cum quidem totam quibusdam impedit magni
                    minus modi optio quam, vero ad odit ipsa adipisci pariatur
                    eligendi, at animi neque. Perspiciatis recusandae assumenda
                    exercitationem, officia, excepturi sit nam totam eos vel qui
                    repellendus alias, consequuntur cupiditate officiis sunt.
                    Accusamus quia amet aliquid! Ducimus eligendi ab atque qui
                    nesciunt quisquam recusandae voluptas doloribus earum neque
                    ea, inventore aut cupiditate. Tempore optio similique eaque
                    aut iusto, quaerat ullam magnam excepturi quibusdam vel,
                    provident numquam reprehenderit odit dolor laboriosam
                    aspernatur. Dolorem adipisci quaerat ea deserunt, explicabo
                    tenetur labore nulla odit sunt excepturi impedit non a
                    exercitationem! Modi consequuntur nisi aut sit dignissimos
                    voluptas et libero itaque temporibus iure totam animi
                    accusamus, ea eligendi quidem quia vero quam iste veritatis
                    eaque consequatur dicta similique incidunt. Facere qui porro
                    numquam architecto, cupiditate alias tenetur soluta debitis
                    at fuga deserunt voluptatibus omnis. Voluptatum repudiandae
                    ipsum suscipit, eos sapiente quod quasi aspernatur, quos,
                    sed debitis aperiam obcaecati provident at laborum eaque
                    perspiciatis inventore quis repellat. Inventore ipsa, facere
                    quibusdam magni odit earum quasi, natus voluptatum rem cum,
                    est sit corrupti amet modi ipsum possimus repudiandae.
                    Officia recusandae nulla magni quia libero. Consectetur
                    officia cum, nam officiis eaque, mollitia exercitationem qui
                    tenetur amet quas, dicta expedita sapiente modi et?
                    Voluptates debitis dignissimos quasi aliquid quidem est
                    sequi neque impedit possimus mollitia, omnis fugit dolorum
                    deserunt voluptatem quae reiciendis non voluptate odit
                    repellat nisi magnam nesciunt alias praesentium tempora. Ab
                    tempore sequi dolor aperiam accusantium magni numquam sint
                    voluptates qui rem doloremque iste beatae quae quisquam
                    perferendis magnam doloribus rerum quos quis suscipit nobis
                    porro, a, veniam sunt! At velit accusantium obcaecati quo
                    nemo ipsum, quisquam blanditiis dolorum voluptate hic, quod
                    provident adipisci placeat, rem explicabo asperiores aliquid
                    perspiciatis cum maiores facere vero pariatur repellat.
                    Corporis, assumenda rerum corrupti dolor magni quo totam
                    vero aperiam vel aliquid ab maiores ullam, animi quos
                    facilis odio omnis! Totam aliquid cum eveniet hic eligendi
                    at nam nesciunt libero molestias ab maiores porro, excepturi
                    consectetur est amet. Modi alias doloremque ullam quidem
                    fuga laborum quod velit quibusdam veniam quis deleniti sed
                    quisquam aliquam suscipit libero, molestias fugit provident
                    iure ad. Culpa beatae dolorem labore illum voluptatibus,
                    facilis magnam nostrum repellendus modi fugit tempore porro
                    odio consequatur dolor obcaecati consequuntur blanditiis sit
                    autem? Optio sit explicabo provident obcaecati voluptate
                    perspiciatis enim cumque officiis tenetur aperiam modi
                    officia rem quos delectus unde fugiat maxime natus ea
                    accusantium, cupiditate quidem. Exercitationem natus culpa
                    dolores obcaecati adipisci assumenda?
                </Text>
            </View>
        </ContentLayout>
    );
};

export default HistoryScreen;
